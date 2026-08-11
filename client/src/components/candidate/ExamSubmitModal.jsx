import {
  AlertTriangle,
  X
} from "lucide-react";

import Button from "../common/Button.jsx";

const ExamSubmitModal = ({
  open,
  onClose,
  onConfirm,
  loading,
  answered,
  total
}) => {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <AlertTriangle className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Submit Exam?
              </h2>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Once submitted, you cannot continue this attempt.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          <div className="rounded-lg bg-slate-50 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">
                Answered
              </span>

              <span className="font-semibold text-slate-900">
                {answered}/{total}
              </span>
            </div>

            {answered < total && (
              <p className="mt-3 text-xs leading-5 text-amber-700">
                You still have unanswered questions.
              </p>
            )}
          </div>

          <div className="mt-5 flex justify-end gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={loading}
            >
              Continue Exam
            </Button>

            <Button
              type="button"
              onClick={onConfirm}
              loading={loading}
            >
              Submit Exam
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamSubmitModal;