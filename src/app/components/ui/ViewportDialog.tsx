"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

export default function ViewportDialog({
  label,
  dir,
  className,
  onClose,
  children,
}: {
  label: string;
  dir: "ltr" | "rtl";
  className: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return createPortal(
    <dialog
      ref={ref}
      aria-label={label}
      dir={dir}
      className={`fixed inset-0 m-auto overscroll-contain p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm ${className}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        // Keep the homepage's section navigation from handling dialog keys.
        event.stopPropagation();
      }}
    >
      {children}
    </dialog>,
    document.body,
  );
}
