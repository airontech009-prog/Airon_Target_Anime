import {
  Sparkles,
  Undo2,
  CheckCircle2,
  Trophy,
  RotateCcw,
} from "lucide-react";

export type ToastIcon =
  | "sparkle"
  | "undo"
  | "check"
  | "trophy"
  | "reset";

interface ToastProps {
  visible: boolean;
  message: string;
  icon: ToastIcon;
}

export function Toast({ visible, message, icon }: ToastProps) {
  const Icon =
    icon === "undo"
      ? Undo2
      : icon === "check"
        ? CheckCircle2
        : icon === "trophy"
          ? Trophy
          : icon === "reset"
            ? RotateCcw
            : Sparkles;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-gutter-lg left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all duration-surface-enter ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="px-gutter-md py-gutter-sm rounded-full bg-surface-container-high border border-secondary text-secondary font-label text-label-lg flex items-center gap-gutter-sm shadow-lg whitespace-nowrap">
        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{message}</span>
      </div>
    </div>
  );
}
