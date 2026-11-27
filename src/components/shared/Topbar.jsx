import { Search, CircleUserRound, Menu } from "lucide-react";
import { Input } from "../ui";

function Topbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between border-b border-border-neutral bg-text-primary px-4 py-3 text-white lg:min-h-20 lg:bg-surface lg:px-8 lg:text-text-primary">
      {/* Mobile Menu */}
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="فتح القائمة"
        className="flex size-10 shrink-0 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
      >
        <Menu size={24} />
      </button>

      {/* Mobile Brand */}
      <span className="absolute left-1/2 -translate-x-1/2 font-brand text-xl font-bold text-white lg:hidden">
        دورك
      </span>

      {/* Desktop Search */}
      <div className="relative hidden w-full max-w-sm lg:block">
        <Search
          size={18}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted"
        />

        <Input
          type="search"
          placeholder="بحث في اللوحة..."
          aria-label="البحث في لوحة الإدارة"
          className="h-11 w-full rounded-full bg-surface py-2 pl-4 pr-11"
        />
      </div>

      {/* Admin Info */}
      <div className="flex shrink-0 items-center gap-3">
        <div className="hidden text-left lg:block">
          <p className="text-sm font-bold text-text-primary">أحمد المدير</p>
          <p className="text-xs text-text-muted" dir="ltr">
            admin@dorak.sy
          </p>
        </div>

        <div className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white lg:bg-text-primary">
          <CircleUserRound size={22} />
        </div>
      </div>
    </header>
  );
}

export default Topbar;
