import { useEffect, useRef, useState } from "react";
import { Search, CircleUserRound, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button, Input } from "../ui";
import useSearchSuggestions from "../../hooks/useSearchSuggestions";
import Brand from "../brand/Logo";
import Notifications from "./Notifications";

const SEARCH_GROUPS = [
  {
    key: "categories",
    label: "التصنيفات",
    icon: "🏷️",
    path: "/categories",
  },
  {
    key: "products",
    label: "المنتجات والباقات",
    icon: "📦",
    path: "/products",
  },
  {
    key: "users",
    label: "المستخدمون",
    icon: "👤",
    path: "/users",
  },
  {
    key: "orders",
    label: "الطلبات",
    icon: "🛍️",
    path: "/orders",
  },
  {
    key: "eventRequests",
    label: "طلبات الشركات والفعاليات",
    icon: "🎪",
    path: "/event-requests",
  },
];

function getItemTitle(item, type) {
  if (type === "orders") {
    return `طلب ${item.orderNumber ?? item.id ?? ""}`;
  }

  if (type === "eventRequests") {
    return (
      item.organization || item.name || `طلب ${item.id?.slice(0, 8) ?? ""}`
    );
  }

  return (
    item.nameAr ||
    item.name ||
    item.title ||
    item.email ||
    item.slug ||
    item.id ||
    "عنصر بدون اسم"
  );
}

function SearchResults({
  query,
  results,
  isLoading,
  isError,
  errors = [],
  hasResults,
  onSelect,
}) {
  if (!query.trim()) return null;

  return (
    <div
      className="absolute right-0 top-full z-50 mt-2 max-h-[420px] w-full overflow-y-auto rounded-2xl border border-border-neutral bg-white p-2 shadow-xl"
      dir="rtl"
    >
      {isLoading && (
        <p className="p-4 text-center text-sm text-text-muted">جارٍ البحث...</p>
      )}

      {!isLoading && isError && (
        <p className="p-4 text-center text-sm text-red-600">
          تعذر تنفيذ البحث. حاول مرة أخرى.
        </p>
      )}

      {!isLoading && !isError && !hasResults && (
        <p className="p-4 text-center text-sm text-text-muted">
          لا توجد نتائج مطابقة لـ "{query}"
        </p>
      )}

      {!isLoading &&
        SEARCH_GROUPS.map((group) => {
          const items = results[group.key] ?? [];

          if (!items.length) return null;

          return (
            <div key={group.key} className="mb-2 last:mb-0">
              <p className="px-3 py-2 text-xs font-bold text-text-muted">
                {group.icon} {group.label}
              </p>

              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(group, item)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-right text-sm text-text-primary transition hover:bg-admin"
                >
                  <span className="min-w-0 truncate font-semibold">
                    {getItemTitle(item, group.key)}
                  </span>

                  <span className="shrink-0 text-xs text-text-muted">فتح</span>
                </button>
              ))}
            </div>
          );
        })}

      {!isLoading && errors.length > 0 && !isError && (
        <p className="border-t border-border-neutral px-3 py-2 text-xs text-text-muted">
          تعذر تحميل بعض أقسام البحث.
        </p>
      )}
    </div>
  );
}

function Topbar({ onMenuClick }) {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const desktopSearchRef = useRef(null);
  const mobileSearchRef = useRef(null);

  const { results, isLoading, isError, errors, hasResults } =
    useSearchSuggestions(query);

  // إغلاق الاقتراحات عند الضغط خارج حقول البحث
  useEffect(() => {
    function handleOutsideClick(event) {
      const clickedInsideDesktop = desktopSearchRef.current?.contains(
        event.target,
      );

      const clickedInsideMobile = mobileSearchRef.current?.contains(
        event.target,
      );

      if (!clickedInsideDesktop && !clickedInsideMobile) {
        setIsSearchOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
        setIsMobileSearchOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSelect = (group, item) => {
    if (!item?.id) return;

    setIsSearchOpen(false);
    setIsMobileSearchOpen(false);
    setQuery("");

    if (group.key === "orders") {
      navigate(`/orders/${item.id}`);
      return;
    }

    if (group.key === "eventRequests") {
      navigate(`/event-requests/${item.id}`);
      return;
    }

    navigate(group.path);
  };

  function renderSearchForm(isMobile = false) {
    const searchRef = isMobile ? mobileSearchRef : desktopSearchRef;

    return (
      <form
        ref={searchRef}
        onSubmit={(event) => event.preventDefault()}
        className={`relative flex items-center gap-2 ${
          isMobile ? "w-full" : "hidden w-full max-w-[420px] lg:flex"
        }`}
      >
        <div className="relative min-w-0 flex-1">
          <Search
            size={18}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted"
          />

          <Input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setIsSearchOpen(Boolean(event.target.value.trim()));
            }}
            onFocus={() => {
              if (query.trim()) setIsSearchOpen(true);
            }}
            placeholder="ابحث في لوحة الإدارة..."
            aria-label="البحث في لوحة الإدارة"
            autoFocus={isMobile}
            className="h-11 w-full bg-surface py-2 pl-4 pr-11"
          />
        </div>

        {isMobile && (
          <Button
            type="button"
            onClick={() => {
              setIsMobileSearchOpen(false);
              setIsSearchOpen(false);
            }}
          >
            إغلاق
          </Button>
        )}

        {isSearchOpen && (
          <SearchResults
            query={query}
            results={results}
            isLoading={isLoading}
            isError={isError}
            errors={errors}
            hasResults={hasResults}
            onSelect={handleSelect}
          />
        )}
      </form>
    );
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border-neutral bg-surface px-4 py-3 text-text-primary lg:min-h-[84px] lg:px-8">
      <div className="relative flex min-h-10 items-center justify-between gap-3">
        {/* Mobile Menu */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="فتح القائمة"
          className="flex size-10 shrink-0 items-center justify-center rounded-lg hover:bg-admin lg:hidden"
        >
          <Menu size={24} />
        </button>

        {/* Desktop Search */}
        {renderSearchForm()}

        {/* Mobile Brand */}
        <span className="absolute left-1/2 -translate-x-1/2 font-brand text-xl font-bold lg:hidden">
          <Brand isView size="sm" />
        </span>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Mobile Search Toggle */}
          <button
            type="button"
            onClick={() => {
              setIsMobileSearchOpen((open) => !open);
              setIsSearchOpen(false);
            }}
            aria-label={isMobileSearchOpen ? "إغلاق البحث" : "فتح البحث"}
            aria-expanded={isMobileSearchOpen}
            className="flex size-10 items-center justify-center rounded-lg hover:bg-admin lg:hidden"
          >
            {isMobileSearchOpen ? <X size={22} /> : <Search size={22} />}
          </button>

          <Notifications />

          {/* Admin Profile */}
          <div className="hidden items-center gap-3 lg:flex">
            <div className="text-left">
              <p className="text-sm font-bold">أحمد المدير</p>
              <p className="text-xs text-text-muted" dir="ltr">
                admin@dorak.sy
              </p>
            </div>

            <div className="flex size-10 items-center justify-center rounded-full bg-text-primary text-white">
              <CircleUserRound size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search */}
      {isMobileSearchOpen && (
        <div className="mt-3 lg:hidden">{renderSearchForm(true)}</div>
      )}
    </header>
  );
}

export default Topbar;
