import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

import { SectionHeading } from "../../../components/ui";
import ConfirmDeleteModal from "../../../components/shared/ConfirmDeleteModal";

import UsersTable from "../components/UsersTable";
import UserHistoryModal from "../components/UserHistoryModal";
import { GOVERNORATE_OPTIONS, initialUsers } from "../data/usersData";

const ITEMS_PER_PAGE = 5;

function UsersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [selectedGovernorate, setSelectedGovernorate] = useState("all");
  const [isGovMenuOpen, setIsGovMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [viewingUser, setViewingUser] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);

  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsGovMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredUsers =
    selectedGovernorate === "all"
      ? users
      : users.filter((user) => user.governorate === selectedGovernorate);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / ITEMS_PER_PAGE),
  );

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const startItem =
    filteredUsers.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endItem = Math.min(currentPage * ITEMS_PER_PAGE, filteredUsers.length);

  const activeGovLabel =
    GOVERNORATE_OPTIONS.find((opt) => opt.value === selectedGovernorate)
      ?.label || "كل المحافظات";

  function handleSelectGovernorate(option) {
    if (option.disabled) return;
    setSelectedGovernorate(option.value);
    setCurrentPage(1);
    setIsGovMenuOpen(false);
  }

  function confirmDelete() {
    if (!userToDelete) return;

    const updatedUsers = users.filter((user) => user.id !== userToDelete.id);
    setUsers(updatedUsers);
    setUserToDelete(null);

    const nextFilteredCount =
      selectedGovernorate === "all"
        ? updatedUsers.length
        : updatedUsers.filter((u) => u.governorate === selectedGovernorate)
            .length;
    const nextTotalPages = Math.max(
      1,
      Math.ceil(nextFilteredCount / ITEMS_PER_PAGE),
    );
    if (currentPage > nextTotalPages) {
      setCurrentPage(nextTotalPages);
    }
  }

  return (
    <>
      <div className="flex flex-col gap-6">
        {/* الترويسة وفلتر المحافظات */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <SectionHeading
            title="إدارة المستخدمين"
            description="متابعة حسابات العملاء وسجل الإيجار والشراء"
            size="lg"
          />

          {/* القائمة المنسدلة للمحافظات */}
          <div ref={dropdownRef} className="relative self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setIsGovMenuOpen((prev) => !prev)}
              className="flex min-w-40 items-center justify-between gap-3 rounded-full border border-border-neutral bg-surface px-4 py-2.5 text-sm font-semibold text-text-primary shadow-xs transition-colors hover:border-brand-primary"
            >
              <span>{activeGovLabel}</span>
              <ChevronDown
                size={16}
                className={`text-text-muted transition-transform ${
                  isGovMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isGovMenuOpen && (
              <div className="absolute left-0 z-20 mt-2 w-48 rounded-2xl border border-border-neutral bg-surface p-1.5 shadow-card">
                {GOVERNORATE_OPTIONS.map((option) => {
                  const isSelected = selectedGovernorate === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      disabled={option.disabled}
                      onClick={() => handleSelectGovernorate(option)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-right text-sm transition-colors ${
                        option.disabled
                          ? "cursor-not-allowed text-xs text-text-muted/60"
                          : isSelected
                            ? "font-bold text-brand-primary"
                            : "font-medium text-text-primary hover:bg-admin"
                      }`}
                    >
                      <span>{option.label}</span>
                      {isSelected && (
                        <Check size={15} className="shrink-0 text-brand-primary" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* جدول المستخدمين */}
        <UsersTable
          users={paginatedUsers}
          totalCount={filteredUsers.length}
          currentPage={currentPage}
          totalPages={totalPages}
          startItem={startItem}
          endItem={endItem}
          onPageChange={setCurrentPage}
          onViewHistory={(user) => setViewingUser(user)}
          onDelete={(user) => setUserToDelete(user)}
        />
      </div>

      {/* نافذة سجل معاملات العميل */}
      <UserHistoryModal
        user={viewingUser}
        onClose={() => setViewingUser(null)}
      />

      {/* نافذة تأكيد حذف الحساب */}
      <ConfirmDeleteModal
        isOpen={Boolean(userToDelete)}
        onClose={() => setUserToDelete(null)}
        onConfirm={confirmDelete}
        title="تأكيد حذف الحساب"
        message={`هل أنت متأكد من حذف حساب ${userToDelete?.fullName}؟ لا يمكن التراجع عن هذه العملية.`}
      />
    </>
  );
}

export default UsersPage;