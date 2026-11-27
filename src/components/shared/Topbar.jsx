import { Search, CircleUserRound } from "lucide-react";
import { Input } from "../ui";

function Topbar() {
  return (
    <header className="flex min-h-20 items-center justify-between gap-4 border-b border-border-neutral bg-surface px-5 py-4 md:px-8">
      {/* Search */}
      <div className="relative w-full max-w-sm">
        <Search
          size={18}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted"
        />

        <Input
          type="search"
          placeholder="بحث في اللوحة..."
          aria-label="البحث في لوحة الإدارة"
          className="h-11 w-full rounded-full border border-border-neutral bg-surface py-2 pl-4 pr-11 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-brand-primary"
        />
      </div>

      {/* Admin Info */}
      <div className="flex shrink-0 items-center gap-3">
        <div className="hidden text-left sm:block">
          <p className="text-sm font-bold text-text-primary">أحمد المدير</p>
          <p className="text-xs text-text-muted" dir="ltr">
            admin@dorak.sy
          </p>
        </div>

        <div className="flex size-10 items-center justify-center rounded-full bg-text-primary text-white">
          <CircleUserRound size={22} />
        </div>
      </div>
    </header>
  );
}

export default Topbar;
