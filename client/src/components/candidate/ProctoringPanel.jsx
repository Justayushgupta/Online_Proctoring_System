import {
  Maximize,
  ShieldCheck
} from "lucide-react";

import Button from "../common/Button.jsx";

import CameraPreview from "./CameraPreview.jsx";
import ProctoringStatus from "./ProctoringStatus.jsx";
import ViolationLog from "./ViolationLog.jsx";

const ProctoringPanel = ({
  stream,
  cameraActive,
  microphoneActive,
  fullscreen,
  violations,
  onFullscreen
}) => {
  return (
    <aside className="space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-slate-600" />

          <h3 className="text-sm font-semibold text-slate-900">
            Live Proctoring
          </h3>
        </div>

        <CameraPreview
          stream={stream}
          active={cameraActive}
        />
      </div>

      <ProctoringStatus
        cameraActive={
          cameraActive
        }
        microphoneActive={
          microphoneActive
        }
        fullscreen={
          fullscreen
        }
        violationCount={
          violations.length
        }
      />

      {!fullscreen && (
        <Button
          className="w-full"
          onClick={onFullscreen}
        >
          <Maximize className="h-4 w-4" />
          Return to Fullscreen
        </Button>
      )}

      <ViolationLog
        violations={violations}
      />
    </aside>
  );
};

export default ProctoringPanel;