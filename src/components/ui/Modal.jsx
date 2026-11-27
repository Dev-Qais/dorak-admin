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
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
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
          w-full ${sizes[size] ?? sizes.md}
          max-h-[90vh] overflow-y-auto rounded-2xl
          bg-bg-surface shadow-card
        `}
      >
        {(title || description) && (
          <header className="flex items-start justify-between gap-4 border-b border-border-neutral p-5">
            <div className="flex flex-col gap-2">
              {title && (
                <h2
                  id={titleId}
                  className="text-lg font-bold text-text-primary"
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
              className="rounded-lg p-2 text-text-muted transition-colors hover:bg-brand-primary-soft hover:text-brand-primary"
            >
              <X size={20} />
            </button>
          </header>
        )}

        <div className="p-5">{children}</div>

        {footer && (
          <footer className="border-t border-border-neutral p-5">
            {footer}
          </footer>
        )}
      </section>
    </div>,
    document.body,
  );
}

export default Modal;
