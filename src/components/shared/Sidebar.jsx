import { NavLink, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

import Brand from "../brand/Logo";
import { Badge } from "../ui";
import { adminNavigation } from "../../data/navigation";
import useAuthStore from "../../features/auth/store/authStore";

function Sidebar() {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col border-l border-border-neutral bg-surface px-4 py-6">
      {/* Brand */}
      <div className="flex items-center justify-between gap-2">
        <Brand size="md" isView />

        <Badge variant="primary" size="sm">
          Admin
        </Badge>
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
                  className={({ isActive }) =>
                    `relative flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors
                    ${
                      isActive
                        ? "bg-brand-primary-soft text-text-primary"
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
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold  transition-colors hover:bg-brand-primary-soft hover:text-brand-primary"
        >
          <LogOut size={19} />
          <span className="text-[var(--bg-admin)]">تسجيل الخروج</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
