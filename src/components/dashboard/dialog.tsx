"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

/** Modal built on the native dialog element, which handles focus and Escape. */
export function Dialog({
  title,
  onClose,
  className = "max-w-md",
  children,
}: {
  title: string;
  onClose: () => void;
  className?: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className={`m-auto w-[calc(100%-2rem)] rounded-panel bg-white p-6 text-ink shadow-float backdrop:bg-ink/50 sm:p-8 ${className}`}
    >
      <h2 id={titleId} className="text-2xl font-extrabold tracking-tight">
        {title}
      </h2>
      {children}
    </dialog>
  );
}
