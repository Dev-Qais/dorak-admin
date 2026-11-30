import { useState } from "react";
import { Search, CircleUserRound, Menu, X } from "lucide-react";
import { Button, Input } from "../ui";

function Topbar({ onMenuClick, onSearch }) {
  const [query, setQuery] = useState("");
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  function handleSearch(event) {
    event.preventDefault();

    const trimmedQuery = query.trim();

    if (!trimmedQuery) return;

    onSearch?.(trimmedQuery);
    setIsMobileSearchOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border-neutral  px-4 py-3 text-white lg:min-h-[84px] lg:px-8 bg-surface lg:text-text-primary">
      <div className="flex min-h-10 items-center justify-between">
        {/* Mobile Menu */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="فتح القائمة"
          className="flex size-10 shrink-0 items-center justify-center rounded-lg text-text-primary hover:bg-white/10 lg:hidden"
        >
          <Menu size={24} />
        </button>

        {/* Mobile Brand */}
        <span className="absolute left-1/2 -translate-x-1/2 font-brand text-xl font-bold text-text-primary lg:hidden">
          دورك
        </span>

        {/* Desktop Search */}
        <form
          onSubmit={handleSearch}
          className="hidden w-full max-w-[360px] items-center gap-2 lg:flex"
        >
          <div className="relative min-w-0 flex-1">
            <Search
              size={18}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-text-primary"
            />

            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="بحث في اللوحة..."
              aria-label="البحث في لوحة الإدارة"
              className="h-full w-full outline-none bg-surface py-2 pl-4 pr-11"
            />
          </div>

          <Button type="submit">بحث</Button>
        </form>

        {/* Mobile Search Button */}
        <button
          type="button"
          onClick={() => setIsMobileSearchOpen((open) => !open)}
          aria-label={isMobileSearchOpen ? "إغلاق البحث" : "فتح البحث"}
          aria-expanded={isMobileSearchOpen}
          className="flex size-10 items-center justify-center rounded-lg text-text-primary hover:bg-white/10 lg:hidden"
        >
          {isMobileSearchOpen ? <X size={22} /> : <Search size={22} />}
        </button>

        {/* Admin Info */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <div className="text-left">
            <p className="text-sm font-bold text-text-primary">أحمد المدير</p>
            <p className="text-xs text-text-muted" dir="ltr">
              admin@dorak.sy
            </p>
          </div>

          <div className="flex size-10 items-center justify-center rounded-full bg-text-primary text-white">
            <CircleUserRound size={22} />
          </div>
        </div>
      </div>

      {/* Mobile Search Dropdown */}
      {isMobileSearchOpen && (
        <form
          onSubmit={handleSearch}
          className="mt-3 flex items-center gap-2 lg:hidden"
        >
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث في لوحة الإدارة..."
            aria-label="البحث في لوحة الإدارة"
            autoFocus
            className="h-11 min-w-0 flex-1 rounded-full bg-surface text-text-primary"
          />

          <button
            type="submit"
            className="h-11 shrink-0 rounded-full bg-brand-primary px-5 text-sm font-bold text-white"
          >
            بحث
          </button>
        </form>
      )}
    </header>
  );
}

export default Topbar;
