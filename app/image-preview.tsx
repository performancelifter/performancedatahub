"use client";
import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { useLanguage } from "./i18n";

export default function ImagePreview({
  src,
  darkSrc,
  alt,
  width,
  height,
  children,
  className,
  label,
}: {
  src: string;
  darkSrc?: string;
  alt: string;
  width: number;
  height: number;
  children: ReactNode;
  className: string;
  label: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const { language } = useLanguage();
  return (
    <>
      <button
        className={className}
        type="button"
        aria-haspopup="dialog"
        aria-label={label}
        onClick={() => {
          setPreviewSrc(
            darkSrc && document.documentElement.dataset.theme === "dark"
              ? darkSrc
              : src,
          );
          dialog.current?.showModal();
        }}
      >
        {children}
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        className="image-modal"
        aria-label={label}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <button
          type="button"
          aria-label={language === "en" ? "Close" : "Schließen"}
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        {previewSrc && (
          <Image
            key={previewSrc}
            src={previewSrc}
            width={width}
            height={height}
            alt={alt}
            loading="eager"
          />
        )}
      </dialog>
    </>
  );
}
