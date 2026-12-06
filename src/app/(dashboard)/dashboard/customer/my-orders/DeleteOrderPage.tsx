"use client";

import { Order } from "@/app/type.ts";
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

import { deleteOrderPage } from "@/lib/actions/deleteOrder";
import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const DeleteMyOrderPage = ({ order }: { order: Order }) => {
  const router = useRouter();

  const handleDeleteButton = async () => {
    try {
      const result = await deleteOrderPage(order._id);

      if (result) {
        toast.success(`${order.itemName} order cancelled successfully`);
        router.refresh();
      } else {
        toast.error("Failed to cancel order");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button
          type="button"
          className="flex items-center justify-center gap-1.5 rounded-lg border border-[#f0d4d1] px-3 py-2.5 text-xs font-semibold text-[#c83e42] transition hover:bg-[#fceaea] dark:border-[#633030] dark:hover:bg-[#492323]"
        >
          <Trash2 size={15} />
          Cancel
        </button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Are you sure you want to cancel this order?
          </AlertDialogTitle>

          <AlertDialogDescription>{order.itemName}</AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Keep Order</AlertDialogCancel>

          <AlertDialogAction onClick={handleDeleteButton}>
            Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteMyOrderPage;
