import { MenuItem } from "@/app/type.ts";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { adminDeletePage } from "@/lib/actions/deleteOrder";

import { Trash2 } from "lucide-react";
import { redirect } from "next/navigation";
import { toast } from "react-toastify";

const DeleteAdminMenuPage = ({ item }: { item: MenuItem }) => {
  const handleDeleteButton = async () => {
    const result = await adminDeletePage(item._id);
    console.log("admin delete menu from", result);
    if (result) {
      toast.success(`${item.itemName} order cancelled successfully`);
      redirect("/dashboard/admin/manage-menu-items");
    } else {
      toast.error("Failed to cancel order");
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <button
          type="button"
          title="Delete Item"
          className="flex items-center justify-center rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-600 transition hover:bg-red-100"
        >
          <Trash2 size={16} />
        </button>
      </AlertDialogTrigger>

      <AlertDialogContent className="rounded-2xl">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-lg font-semibold text-gray-900">
            Delete Menu Item?
          </AlertDialogTitle>

          <AlertDialogDescription className="text-sm leading-6 text-gray-600">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-gray-900">{item.itemName}</span>
            ? This action is permanent and cannot be undone. Once deleted, this
            menu item will be removed from your menu and will no longer be
            available to customers.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel className="rounded-lg">Cancel</AlertDialogCancel>

          <AlertDialogAction
            onClick={handleDeleteButton}
            className="rounded-lg bg-red-600 text-white hover:bg-red-700"
          >
            Delete Item
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteAdminMenuPage;
