import { MenuItem, Order } from "@/app/type.ts";
import { getDetails } from "@/lib/actions/menuDetails";
import MenuDetailsCard from "./MenuDetailsCard";
import { myOrderPage } from "@/lib/actions/myOrder";

const MenuDetailsPage = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  const detailsData: MenuItem = await getDetails(id);
  const orders = await myOrderPage();
  const alreadyOrdered = orders.some(
    (order: Order) => String(order.itemId) === String(detailsData._id),
  );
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
