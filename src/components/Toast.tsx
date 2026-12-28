import {
  Sparkles,
  Undo2,
  CheckCircle2,
  Trophy,
  RotateCcw,
  PlusCircle,
  Trash2,
} from "lucide-react";

export type ToastIcon =
  | "sparkle"
  | "undo"
  | "check"
  | "trophy"
  | "reset"
  | "add"
  | "remove";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

interface ToastProps {
  visible: boolean;
  message: string;
  icon: ToastIcon;
  action?: ToastAction;
}

export function Toast({ visible, message, icon, action }: ToastProps) {
  const Icon =
    icon === "undo"
      ? Undo2
      : icon === "check"
        ? CheckCircle2
        : icon === "trophy"
          ? Trophy
          : icon === "reset"
            ? RotateCcw
            : icon === "add"
              ? PlusCircle
              : icon === "remove"
                ? Trash2
                : Sparkles;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-gutter-lg left-1/2 -translate-x-1/2 z-50 transition-all duration-surface-enter ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      } ${!action ? "pointer-events-none" : ""}`}
    >
      <div className="px-gutter-md py-gutter-sm rounded-full bg-surface-container-high border border-secondary text-secondary font-label text-label-lg flex items-center gap-gutter-sm shadow-lg whitespace-nowrap">
        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{message}</span>
        {action && visible && (
          <button
            type="button"
            onClick={action.onClick}
            className="ml-1 px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary hover:opacity-90 font-label text-label-sm cursor-pointer transition-opacity"
          >
            {action.label}
          </button>
        )}
      </div>
    </div>
  );
}
