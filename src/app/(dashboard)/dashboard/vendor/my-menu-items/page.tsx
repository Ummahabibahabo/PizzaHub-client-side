import { myMenu } from "@/lib/actions/myMenus";
import Link from "next/link";
import { Plus, UtensilsCrossed } from "lucide-react";
import { MenuItem } from "@/app/type.ts";
import EmptyMyMenuPage from "./emptyMenu";
import MyMenuCardPage from "./MyMenuCard";

const MyMenuItemsPage = async () => {
  const data: MenuItem[] = await myMenu();

  return (
    <div className="w-full min-h-screen bg-[rgb(250,249,247)] dark:bg-[#171412] p-3 md:p-5 lg:p-6">
      <div className="w-full rounded-2xl border border-[#eae7e3] dark:border-[#38302B] bg-white dark:bg-[#25201D] text-black dark:text-white shadow-sm">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#eeeae6] dark:border-[#38302B] px-5 py-6 sm:flex-row sm:items-center md:px-8">
          <div>
            <h1 className="text-2xl font-bold text-[#292524] dark:text-white md:text-3xl">
              Your Menu
            </h1>

            <p className="mt-2 text-sm text-[#99918b] dark:text-[#b8ada5]">
              Manage your menu items, update details and track approval status.
            </p>

            {/* Total Menu Count */}
            <div className="mt-5 inline-flex items-center gap-3 rounded-xl border border-[#f0dfd7] dark:border-[#49332d] bg-[#fff8f4] dark:bg-[#30231f] px-4 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#fbe5dc] dark:bg-[#49302a] text-[#c83e42]">
                <UtensilsCrossed size={20} />
              </div>

              <div>
                <p className="text-xs font-medium text-[#99918b] dark:text-[#b8ada5]">
                  Total Menu Items
                </p>

                <p className="text-xl font-bold text-[#292524] dark:text-white">
                  {data.length}
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/dashboard/vendor/add-menu-item"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#c83e42] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#ae3035]"
          >
            <Plus size={19} />
            Add item
          </Link>
        </div>

        {/* Menu List */}
        <div className="px-5 md:px-8">
          {data.length === 0 ? (
            <EmptyMyMenuPage />
          ) : (
            data.map((item) => <MyMenuCardPage key={item._id} item={item} />)
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-5 md:px-8">
          <p className="text-sm text-[#99918b] dark:text-[#b8ada5]">
            Showing {data.length} menu items
          </p>

          <p className="text-xs font-medium text-[#43865a] dark:text-[#70c58b]">
            PizzaHub Vendor
          </p>
        </div>
      </div>
    </div>
  );
};

export default MyMenuItemsPage;
