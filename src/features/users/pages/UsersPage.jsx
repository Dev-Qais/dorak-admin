import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

import { SectionHeading } from "../../../components/ui";
import ConfirmDeleteModal from "../../../components/shared/ConfirmDeleteModal";

import UsersTable from "../components/UsersTable";
import UserHistoryModal from "../components/UserHistoryModal";
import { GOVERNORATE_OPTIONS } from "../data/usersData";
import { useUsers } from "../../../hooks/users/useUsers";
import { useDeleteUser } from "../../../hooks/users/useDeleteUser";

const ITEMS_PER_PAGE = 5;

function UsersPage() {
  const [selectedGovernorate, setSelectedGovernorate] = useState("all");
  const [isGovMenuOpen, setIsGovMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [viewingUser, setViewingUser] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);
  const { data } = useUsers({
    page: currentPage,
    limit: ITEMS_PER_PAGE,
    governorate: selectedGovernorate,
  });

  const deleteUserMutation = useDeleteUser();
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

  const users = data?.items || [];
  const totalCount = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 1;
  const startItem = totalCount === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endItem = Math.min(currentPage * ITEMS_PER_PAGE, totalCount);

  function handleSelectGovernorate(option) {
    if (option.disabled) return;
    setSelectedGovernorate(option.value);
    setCurrentPage(1);
    setIsGovMenuOpen(false);
  }

  const activeGovLabel =
    GOVERNORATE_OPTIONS.find((opt) => opt.value === selectedGovernorate)
      ?.label || "كل المحافظات";

  const confirmDelete = async () => {
    if (!userToDelete) return;
    try {
      await deleteUserMutation.mutateAsync(userToDelete.id);
      setUserToDelete(null);
    } catch (err) {
      alert(err?.response?.data?.message || "حدث خطأ أثناء حذف المستخدم");
    }
  };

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
          users={users}
          totalCount={totalCount}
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
        message={`هل أنت متأكد من حذف حساب ${userToDelete?.fullName || userToDelete?.name}؟ لا يمكن التراجع عن هذه العملية.`}
      />
    </>
  );
}

export default UsersPage;