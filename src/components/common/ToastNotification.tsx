import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import type { ToastItem } from "../../types";

interface ToastNotificationProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export function ToastNotification({ toasts, onDismiss }: ToastNotificationProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-4 bottom-5 z-[120] flex flex-col items-center gap-3 sm:inset-x-auto sm:right-6 sm:items-end sm:w-[400px]"
    >
      {toasts.map((toast) => {
        const isSuccess = toast.type === "success";
        const isError = toast.type === "error";
        const accentBar = isSuccess ? "bg-lime" : isError ? "bg-red-500" : "bg-white";
        return (
          <div
            key={toast.id}
            role="status"
            className="animate-modal-in pointer-events-auto relative flex w-full items-start gap-3.5 overflow-hidden rounded-sm border border-white/15 bg-graphite/95 p-4 text-white shadow-2xl backdrop-blur-xl"
          >
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${accentBar}`} aria-hidden="true" />
            <div className="mt-0.5 shrink-0 pl-1">
              {isSuccess ? (
                <CheckCircle2 className="h-5 w-5 text-lime" aria-hidden="true" />
              ) : isError ? (
                <AlertCircle className="h-5 w-5 text-red-400" aria-hidden="true" />
              ) : (
                <Info className="h-5 w-5 text-lime" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-heading text-sm font-semibold leading-snug text-white">{toast.title}</p>
              {toast.message && (
                <p className="mt-1 text-xs leading-relaxed text-fog">{toast.message}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-sm p-1 text-fog transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
