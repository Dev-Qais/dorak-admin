import { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LogOut, X } from "lucide-react";

import Brand from "../brand/Logo";
import { Badge } from "../ui";
import { adminNavigation } from "../../data/navigation";
import useAuthStore from "../../features/auth/store/authStore";

function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  // Close drawer with Escape and lock background scrolling.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose?.();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  function handleLogout() {
    onClose?.();
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <button
          type="button"
          aria-label="إغلاق القائمة"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        aria-label="القائمة الرئيسية"
        className={`
          fixed inset-y-0 right-0 z-50
          flex h-dvh w-72 shrink-0 flex-col
          border-l border-border-neutral bg-surface
          px-4 py-6 shadow-xl
          transition-transform duration-300 ease-in-out
          lg:sticky lg:top-0 lg:z-auto lg:h-dvh lg:w-60
          lg:translate-x-0 lg:shadow-none
          ${isOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Brand */}
        <div className="flex items-center justify-between gap-2">
          <Brand size="md" isView />

          <div className="flex items-center gap-2">
            <Badge variant="primary" size="sm">
              Admin
            </Badge>

            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق القائمة"
              className="rounded-lg p-2 text-text-muted hover:bg-page lg:hidden"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-8 flex-1">
          <p className="mb-3 px-3 text-xs font-semibold text-text-muted">
            القائمة
          </p>

          <ul className="flex flex-col gap-2">
            {adminNavigation.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `relative flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors
                      ${
                        isActive
                          ? "bg-brand-primary-soft/60 text-text-primary"
                          : "text-text-muted hover:bg-brand-primary-soft/50 hover:text-text-primary"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <span className="absolute right-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-l-full bg-brand-primary" />
                        )}

                        <Icon
                          size={19}
                          className={
                            isActive ? "text-brand-primary" : "text-text-muted"
                          }
                        />

                        <span>{item.label}</span>
                      </>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Logout */}
        <div className="border-t border-border-neutral pt-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-text-muted transition-colors hover:bg-brand-primary-soft hover:text-brand-primary"
          >
            <LogOut size={19} />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
