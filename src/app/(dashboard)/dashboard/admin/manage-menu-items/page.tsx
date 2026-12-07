import { browseMenu } from "@/lib/actions/browseMenu";
import ManageMenuSearchPage from "./ManageMenuSearch";

const ManageMenuItemsPage = async () => {
  const reviewsItem = await browseMenu();
  console.log("admin manageMenuItems", reviewsItem);
  return (
    <section className="bg-[#FCFAF5] ">
      <div>
        <ManageMenuSearchPage reviewsItem={reviewsItem}></ManageMenuSearchPage>
      </div>
    </section>
  );
};

export default ManageMenuItemsPage;
