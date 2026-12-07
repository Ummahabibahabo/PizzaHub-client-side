import { browseMenu } from "@/lib/actions/browseMenu";

const VendorOverviewPage = async () => {
  const totalMenus = await browseMenu();
  console.log("vendor Overview total menus", totalMenus);
  return <div>VendorOverviewPage</div>;
};

export default VendorOverviewPage;
