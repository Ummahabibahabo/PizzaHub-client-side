
import { myOrderPage } from "@/lib/actions/myOrder";
import { MyOrderCardPage } from "./MyOrderCardPage";
import { Order } from "@/app/type.ts";
import { ShoppingBag } from "lucide-react";
import { getSession } from "@/lib/core/server";

const MyOrderPage = async () => {
  const data: Order[] = await myOrderPage();
  const session = await getSession();

  return (
    <section className="bg-[#FCFAF5] px-4 py-8 dark:bg-[#211c19] sm:px-6 md:px-8 md:py-10">
      <div>

        {/* Page Heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-[#c83e42]">
            Customer Dashboard
          </p>

          <h1 className="text-2xl font-bold text-[#292524] dark:text-white md:text-3xl">
            My Orders
          </h1>

          <p className="mt-2 text-sm text-[#99918b] dark:text-[#b8ada5]">
            Track your pizza orders and delivery information.
          </p>
        </div>

        {/* Order History Heading */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag size={19} className="text-[#c83e42]" />

            <h2 className="font-bold text-[#292524] dark:text-white">
              Order History
            </h2>
          </div>

          <span className="rounded-full bg-[#fff0ed] px-3 py-1 text-sm font-bold text-[#c83e42] dark:bg-[#492323]">
            {data.length} Orders
          </span>
        </div>

        {/* Row Wise Order Cards */}
        {data.length > 0 ? (
          <div className="flex flex-col gap-5">
            {data.map((item) => (
              <MyOrderCardPage
                key={item._id}
                order={item}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#eeeae6] bg-white py-16 text-center dark:border-[#38302B] dark:bg-[#28221e]">
            <ShoppingBag
              size={40}
              className="mx-auto mb-3 text-[#c83e42]"
            />

            <h2 className="font-bold text-[#292524] dark:text-white">
              No Orders Yet
            </h2>

            <p className="mt-2 text-sm text-[#99918b] dark:text-[#b8ada5]">
              Your orders will appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyOrderPage;
