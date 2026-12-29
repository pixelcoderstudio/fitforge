import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { Modal } from "./Modal";
import { PrimaryButton } from "./PrimaryButton";
import { SecondaryButton } from "./SecondaryButton";

interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message?: string;
  children?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "default" | "danger" | "success";
}

export function ConfirmationModal({
  open,
  onClose,
  onConfirm,
  title,
  message,
  children,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "default",
}: ConfirmationModalProps) {
  return (
    <Modal open={open} onClose={onClose} title={title} maxWidth="max-w-md">
      <div className="flex flex-col">
        <div className="mb-5 flex items-center gap-3">
          {variant === "danger" ? (
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-red-500/15 text-red-400">
              <AlertTriangle className="h-6 w-6" />
            </div>
          ) : variant === "success" ? (
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-lime/15 text-lime">
              <CheckCircle2 className="h-6 w-6" />
            </div>
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-white/10 text-lime">
              <Info className="h-6 w-6" />
            </div>
          )}
        </div>

        {message && <p className="text-sm leading-relaxed text-fog">{message}</p>}
        {children && <div className="mt-4">{children}</div>}

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <SecondaryButton onClick={onClose} className="w-full sm:w-auto">
            {cancelLabel}
          </SecondaryButton>
          <div className="w-full sm:w-auto">
            {variant === "danger" ? (
              <button
                type="button"
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
                className="w-full rounded-sm bg-red-500 px-6 py-3.5 font-heading text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-red-600 cursor-pointer"
              >
                {confirmLabel}
              </button>
            ) : (
              <PrimaryButton
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
                fullWidth
              >
                {confirmLabel}
              </PrimaryButton>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
