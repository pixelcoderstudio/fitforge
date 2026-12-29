import React, { createContext, useCallback, useContext, useRef, useState } from "react";
import type { ToastItem, ToastType } from "../types";
import { ToastNotification } from "../components/common/ToastNotification";

interface ToastContextValue {
  showToast: (type: ToastType, title: string, message?: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = timersRef.current[id];
    if (timer) {
      clearTimeout(timer);
      delete timersRef.current[id];
    }
  }, []);

  const showToast = useCallback(
    (type: ToastType, title: string, message?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => {
        const next = [...prev, { id, type, title, message }];
        // Keep maximum of 4 toasts visible
        const overflow = next.length - 4;
        if (overflow > 0) {
          next.slice(0, overflow).forEach((t) => {
            const timer = timersRef.current[t.id];
            if (timer) clearTimeout(timer);
          });
          return next.slice(overflow);
        }
        return next;
      });
      timersRef.current[id] = setTimeout(() => {
        dismissToast(id);
      }, type === "error" ? 5500 : 4200);
    },
    [dismissToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastNotification toasts={toasts} onDismiss={dismissToast} />
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used inside ToastProvider");
  }
  return ctx;
}
