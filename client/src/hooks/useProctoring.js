import {
  useCallback,
  useEffect,
  useRef,
  useState
} from "react";

import toast from "react-hot-toast";

import {
  startProctoring,
  recordProctoringEvent,
  sendProctoringHeartbeat,
  stopProctoring
} from "../services/proctoringService.js";

const useProctoring = ({
  attemptId,
  enabled = false
}) => {
  const [
    stream,
    setStream
  ] = useState(null);

  const [
    cameraActive,
    setCameraActive
  ] = useState(false);

  const [
    microphoneActive,
    setMicrophoneActive
  ] = useState(false);

  const [
    fullscreen,
    setFullscreen
  ] = useState(
    Boolean(document.fullscreenElement)
  );

  const [
    violations,
    setViolations
  ] = useState([]);

  const [
    proctoringStarted,
    setProctoringStarted
  ] = useState(false);

  const [
    loading,
    setLoading
  ] = useState(false);

  const streamRef =
    useRef(null);

  const startedRef =
    useRef(false);

  const heartbeatRef =
    useRef(null);

  const violationLockRef =
    useRef({});

  const addViolation = useCallback(
    async (
      type,
      severity = "MEDIUM",
      metadata = {}
    ) => {
      if (!attemptId) {
        return;
      }

      const now = Date.now();

      const lastTime =
        violationLockRef.current[
          type
        ] || 0;

      if (
        now - lastTime <
        3000
      ) {
        return;
      }

      violationLockRef.current[
        type
      ] = now;

      const violation = {
        id: `${type}-${now}`,
        type,
        severity,
        metadata,
        createdAt:
          new Date().toISOString()
      };

      setViolations(
        (current) => [
          violation,
          ...current
        ].slice(0, 20)
      );

      try {
        await recordProctoringEvent(
          {
            attemptId,
            type,
            severity,
            metadata
          }
        );
      } catch {
        // Keep local violation state even if network logging fails.
      }
    },
    [attemptId]
  );

  const startMedia =
    useCallback(async () => {
      try {
        const mediaStream =
          await navigator.mediaDevices.getUserMedia(
            {
              video: true,
              audio: true
            }
          );

        streamRef.current =
          mediaStream;

        setStream(
          mediaStream
        );

        const videoTracks =
          mediaStream.getVideoTracks();

        const audioTracks =
          mediaStream.getAudioTracks();

        setCameraActive(
          videoTracks.length >
            0 &&
          videoTracks.some(
            (track) =>
              track.readyState ===
              "live"
          )
        );

        setMicrophoneActive(
          audioTracks.length >
            0 &&
          audioTracks.some(
            (track) =>
              track.readyState ===
              "live"
          )
        );

        return true;
      } catch (error) {
        const errorName =
          error?.name || "";

        if (
          errorName ===
          "NotAllowedError"
        ) {
          await addViolation(
            "CAMERA_MIC_PERMISSION_DENIED",
            "HIGH"
          );

          toast.error(
            "Camera and microphone permission is required."
          );
        } else if (
          errorName ===
          "NotFoundError"
        ) {
          await addViolation(
            "CAMERA_OR_MIC_NOT_FOUND",
            "HIGH"
          );

          toast.error(
            "Camera or microphone was not found."
          );
        } else {
          await addViolation(
            "MEDIA_DEVICE_ERROR",
            "HIGH",
            {
              error:
                error?.message
            }
          );

          toast.error(
            "Unable to access camera or microphone."
          );
        }

        return false;
      }
    }, [addViolation]);

  const enterFullscreen =
    useCallback(async () => {
      try {
        if (
          !document.fullscreenElement
        ) {
          await document.documentElement.requestFullscreen();
        }

        setFullscreen(true);
      } catch {
        await addViolation(
          "FULLSCREEN_REQUEST_FAILED",
          "MEDIUM"
        );
      }
    }, [addViolation]);

  const exitFullscreen =
    useCallback(async () => {
      try {
        if (
          document.fullscreenElement
        ) {
          await document.exitFullscreen();
        }
      } catch {
        // Ignore browser fullscreen errors.
      }
    }, []);

  const start =
    useCallback(async () => {
      if (
        !attemptId ||
        startedRef.current
      ) {
        return false;
      }

      try {
        setLoading(true);

        const mediaReady =
          await startMedia();

        if (!mediaReady) {
          setLoading(false);
          return false;
        }

        await startProctoring(
          attemptId
        );

        startedRef.current =
          true;

        setProctoringStarted(
          true
        );

        await enterFullscreen();

        heartbeatRef.current =
          setInterval(
            async () => {
              try {
                await sendProctoringHeartbeat(
                  attemptId
                );
              } catch {
                // Heartbeat failures should not interrupt the exam.
              }
            },
            30000
          );

        return true;
      } catch (error) {
        toast.error(
          error?.message ||
            "Unable to start proctoring"
        );

        return false;
      } finally {
        setLoading(false);
      }
    }, [
      attemptId,
      startMedia,
      enterFullscreen
    ]);

  const stop =
    useCallback(async () => {
      if (!attemptId) {
        return;
      }

      if (
        heartbeatRef.current
      ) {
        clearInterval(
          heartbeatRef.current
        );

        heartbeatRef.current =
          null;
      }

      const currentStream =
        streamRef.current;

      if (currentStream) {
        currentStream
          .getTracks()
          .forEach((track) =>
            track.stop()
          );
      }

      streamRef.current =
        null;

      setStream(null);
      setCameraActive(false);
      setMicrophoneActive(false);

      try {
        await stopProctoring(
          attemptId
        );
      } catch {
        // Do not block exam navigation.
      }

      startedRef.current =
        false;

      setProctoringStarted(
        false
      );
    }, [attemptId]);

  useEffect(() => {
    if (
      !enabled ||
      !attemptId
    ) {
      return;
    }

    start();

    return () => {
      if (
        heartbeatRef.current
      ) {
        clearInterval(
          heartbeatRef.current
        );

        heartbeatRef.current =
          null;
      }

      const currentStream =
        streamRef.current;

      if (currentStream) {
        currentStream
          .getTracks()
          .forEach((track) =>
            track.stop()
          );
      }

      streamRef.current =
        null;
    };
  }, [
    enabled,
    attemptId,
    start
  ]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const handleVisibility =
      () => {
        if (
          document.hidden
        ) {
          addViolation(
            "TAB_SWITCH",
            "HIGH"
          );
        }
      };

    const handleBlur =
      () => {
        addViolation(
          "WINDOW_BLUR",
          "MEDIUM"
        );
      };

    const handleFullscreen =
      () => {
        const isFullscreen =
          Boolean(
            document.fullscreenElement
          );

        setFullscreen(
          isFullscreen
        );

        if (!isFullscreen) {
          addViolation(
            "FULLSCREEN_EXIT",
            "HIGH"
          );
        }
      };

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    window.addEventListener(
      "blur",
      handleBlur
    );

    document.addEventListener(
      "fullscreenchange",
      handleFullscreen
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

      window.removeEventListener(
        "blur",
        handleBlur
      );

      document.removeEventListener(
        "fullscreenchange",
        handleFullscreen
      );
    };
  }, [
    enabled,
    addViolation
  ]);

  return {
    stream,
    cameraActive,
    microphoneActive,
    fullscreen,
    violations,
    proctoringStarted,
    loading,
    start,
    stop,
    enterFullscreen,
    exitFullscreen,
    addViolation
  };
};

export default useProctoring;