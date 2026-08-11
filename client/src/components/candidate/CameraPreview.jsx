import {
  useEffect,
  useRef
} from "react";

import {
  CameraOff
} from "lucide-react";

const CameraPreview = ({
  stream,
  active
}) => {
  const videoRef =
    useRef(null);

  useEffect(() => {
    const video =
      videoRef.current;

    if (!video) {
      return;
    }

    if (stream) {
      video.srcObject =
        stream;
    } else {
      video.srcObject = null;
    }

    return () => {
      if (video) {
        video.srcObject =
          null;
      }
    };
  }, [stream]);

  if (!active) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-xl bg-slate-900">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-800 text-slate-400">
            <CameraOff className="h-6 w-6" />
          </div>

          <p className="mt-3 text-sm font-medium text-white">
            Camera unavailable
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Camera access is required.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl bg-slate-950">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="aspect-video w-full object-cover"
      />

      <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-slate-950/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
        <span className="h-2 w-2 rounded-full bg-emerald-400" />

        Camera Active
      </div>
    </div>
  );
};

export default CameraPreview;