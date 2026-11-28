import { Eye,Trash2} from "lucide-react";
import { Badge, Pagination } from "../../../components/ui";

function UsersTable({
users = [],
totalCount = 0,
  currentPage = 1,
  totalPages = 1,
  startItem = 0,
  endItem = 0,
  onPageChange,
  onViewHistory,
  onDelete,
})
{
    return(
        <div className="overflow-hidden rounded-2xl border border-border-neutral bg-surface shadow-card">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] table-fixed border-collapse">
                    <thead>
                        <tr className="border-b border-border-neutral bg-admin">
                            <th className="px-6 py-4 text-right text-sm font-semibold text-text-primary" >الاسم الكامل</th>
                            <th className="px-5 py-4 text-sm font-semibold text-text-primary">المحافظة</th>
                            <th className="px-5 py-4 text-sm font-semibold text-text-primary">رقم الهاتف</th>
                            <th className="px-5 py-4 text-sm font-semibold text-text-primary">المستأجرة</th>
                            <th className="px-5 py-4 text-sm font-semibold text-text-primary">المشتراة  </th>
                            <th className="px-5 py-4 text-sm font-semibold text-text-primary">الإجراءات</th>
                            
                        </tr>
                    </thead>
                    <tbody>
                        {users.length === 0 ? (
                            <tr>
                                <td colSpan={6} 
                                className="px-5 py-12 text-center text-sm text-text-muted">
                                    لا يوجد مستخدمين مطابقين للتصفية الحالية.
                                    </td>
                                    </tr>
                        ) : (
                            users.map((user) => (
                                <tr key={user.id} 
                                className="border-b border-border-neutral last:border-0 transition-colors hover:bg-admin/50">
                            <td className="truncate px-6 py-4 text-right text-sm font-bold text-text-primary">
                                {user.fullName}
                                </td>

                                <td className="px-4 py-4 text-center text-sm text-text-muted">
                                {user.governorate}
                                </td>

                                <td className="px-4 py-4 text-center text-sm font-medium text-text-primary">
                                <span dir="ltr">{user.phone}</span>
                                </td>

                            <td className="px-5 py-4 text-center">
                                <Badge variant="info">{user.rentedCount}</Badge>
                            </td>

                            <td className="px-5 py-4 text-center">
                                <Badge
                                variant={user.purchasedCount > 0 ? "success" : "neutral"}
                                >
                                {user.purchasedCount}
                                </Badge>
                            </td>

                            <td className="px-5 py-4 ">
                                <div className="flex items-center justify-center gap-2">
                                    <button 
                                    type="button"
                                    onClick={() => onViewHistory(user)}
                                    aria-label={`عرض سجل المستخدم ${user.fullName}`}
                                    className="flex size-9 items-center justify-center rounded-lg bg-purple-100/80 text-purple-600 transition-colors hover:bg-purple-200/70"                                    >
                                        <Eye size={17} />
                                    </button>

                                    <button
                                    type="button"
                                    onClick={() => onDelete(user)}
                                    aria-label={`حذف ${user.fullName}`}
                                    className="flex size-9 items-center justify-center rounded-lg bg-red-50 text-red-500 transition-colors hover:bg-red-100 hover:text-red-600"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
        </div>
        <div className="flex flex-col items-center justify-between gap-3 border-t border-border-neutral px-5 py-4 sm:flex-row">
            <p className="text-sm text-text-muted">
            عرض {startItem} إلى {endItem} من أصل {totalCount} مستخدم
            </p>

            <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
            />
        </div>
        </div>
    );
}
export default UsersTable;

