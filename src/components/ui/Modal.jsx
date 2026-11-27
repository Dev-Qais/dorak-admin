import { useEffect, useId } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  closeOnOverlay = true,
  size = "md",
}) {
  const titleId = useId();
  const descriptionId = useId();

  const sizes = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    product: "max-w-[820px]",
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(event) => {
        if (closeOnOverlay && event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        className={`
          flex w-full ${sizes[size] ?? sizes.md}
          max-h-[90vh] flex-col overflow-hidden
          rounded-3xl bg-surface shadow-card
        `}
      >
        {(title || description) && (
          <header className="flex shrink-0 items-start justify-between gap-4 border-b border-border-neutral px-8 py-6">
            <div className="flex flex-col gap-2">
              {title && (
                <h2
                  id={titleId}
                  className="text-xl font-bold text-text-primary"
                >
                  {title}
                </h2>
              )}

              {description && (
                <p
                  id={descriptionId}
                  className="text-sm leading-6 text-text-muted"
                >
                  {description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق النافذة"
              className="shrink-0 rounded-full bg-page p-2 text-text-muted transition-colors hover:bg-brand-primary-soft hover:text-brand-primary"
            >
              <X size={20} />
            </button>
          </header>
        )}

        <div className="min-h-0 flex-1 overflow-y-auto px-8 py-5">
          {children}
        </div>

        {footer && (
          <footer className="shrink-0 border-t border-border-neutral px-8 py-4">
            {footer}
          </footer>
        )}
      </section>
    </div>,
    document.body,
  );
}

export default Modal;
