import {Trash2} from "lucide-react";
import { Button, Modal } from "../ui";
function ConfirmDeleteModal({ isOpen, onClose, onConfirm, title, message }) {
return (
    <Modal isOpen={isOpen} onClose={onClose} size="md" >
      <div className="flex flex-col items-center justify-center gap-4 p-3">
        <div className="flex size-12 items-center text-center justify-center rounded-full bg-red-100 text-red-500">
          <Trash2 size={24} />
        </div>
        <h3 className="text-lg font-bold text-text-primary">{title}</h3>
        <p className="text-sm text-text-muted">{message}</p>
        <div className="mt-2 grid w-full grid-cols-2 gap-3">
            <Button variant="danger" onClick={onConfirm} className="!bg-red-600 !text-white hover:!bg-red-700">
           تأكيد حذف
          </Button>
          <Button variant="outline" onClick={onClose}>
            إلغاء
          </Button>
          
        </div>
      </div>
    </Modal>
  );
}
export default ConfirmDeleteModal;