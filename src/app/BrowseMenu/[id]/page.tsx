
import { MenuItem, Order } from "@/app/type.ts";
import { getDetails } from "@/lib/actions/menuDetails";
import MenuDetailsCard from "./MenuDetailsCard";
import { myOrderPage } from "@/lib/actions/myOrder";
import { getSession } from "@/lib/core/server";

const MenuDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  const detailsData: MenuItem = await getDetails(id);

  const session = await getSession();
  const userEmail = session?.user?.email || "";

  const orders = userEmail ? await myOrderPage() : [];

  const alreadyOrdered = Array.isArray(orders)
    ? orders.some(
        (order: Order) => String(order.itemId) === String(detailsData._id),
      )
    : false;

  return (
    <div>
      <MenuDetailsCard
        detailsData={detailsData}
        alreadyOrdered={alreadyOrdered}
      />
    </div>
  );
};

export default MenuDetailsPage;
