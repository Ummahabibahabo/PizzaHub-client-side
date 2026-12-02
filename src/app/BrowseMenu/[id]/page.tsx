import { MenuItem } from "@/app/type.ts";
import { getDetails } from "@/lib/actions/menuDetails";
import MenuDetailsCard from "./MenuDetailsCard";

const MenuDetailsPage = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  const detailsData: MenuItem = await getDetails(id);
  return (
    <div>
      <MenuDetailsCard detailsData={detailsData}></MenuDetailsCard>
    </div>
  );
};

export default MenuDetailsPage;
