import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

interface ResetModalProps {
  open: boolean;
  total: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ResetModal({
  open,
  total,
  onCancel,
  onConfirm,
}: ResetModalProps) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onCancel();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Reset Your Journey?"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-surface-container-lowest/85"
    >
      <div className="w-full max-w-md bg-surface-container rounded-xl p-gutter-lg border border-outline-variant text-center flex flex-col items-center gap-gutter-md">
        <div className="w-12 h-12 rounded-full bg-surface-container-high border border-error flex items-center justify-center text-error">
          <RotateCcw className="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-title text-headline-md text-on-surface">
            Reset Your Journey?
          </h3>
          <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs text-pretty">
            This will uncheck all {total} completed anime and reset your progress
            back to 0%.
          </p>
        </div>
        <div className="flex items-center justify-center gap-gutter-sm w-full">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-gutter-md py-gutter-sm rounded-DEFAULT bg-surface-container-high text-on-surface border border-outline-variant font-label text-label-lg hover:border-primary cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 px-gutter-md py-gutter-sm rounded-DEFAULT bg-error text-on-error font-label text-label-lg hover:opacity-90 cursor-pointer"
          >
            Yes, Reset
          </button>
        </div>
      </div>
    </div>
  );
}
