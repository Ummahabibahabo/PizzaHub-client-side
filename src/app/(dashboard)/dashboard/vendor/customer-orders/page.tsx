import { vendorOrderPage } from "@/lib/actions/vendorOrder";
import { Order } from "@/app/type.ts";
import { Package, ShoppingBag } from "lucide-react";
import { CustomerOrderCardPage } from "./CustomerOrderCard";

const CustomerOrderPage = async () => {
  const data: Order[] = await vendorOrderPage();

  return (
    <section className="min-h-screen bg-[#FCFAF5] px-4 py-8 dark:bg-[#171412] md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#A83B3B]">
            Vendor Dashboard
          </p>

          <h1 className="text-2xl font-bold text-[#332522] dark:text-[#F5EDE7] md:text-3xl">
            Customer Orders
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Manage customer orders and review their delivery information.
          </p>
        </div>

        {/* Order Count */}
        <div className="mb-6 flex items-center justify-between rounded-2xl border border-[#E8DED4] bg-white p-5 dark:border-[#49413B] dark:bg-[#241F1B]">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A83B3B]/10 text-[#A83B3B]">
              <ShoppingBag size={23} />
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total Customer Orders
              </p>
              <h2 className="text-2xl font-bold text-[#332522] dark:text-white">
                {data?.length || 0}
              </h2>
            </div>
          </div>

          <Package className="text-[#A83B3B]/50" size={30} />
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {data && data.length > 0 ? (
            data.map((order) => (
              <CustomerOrderCardPage order={order}></CustomerOrderCardPage>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-[#D9CFC5] bg-white px-5 py-16 text-center dark:border-[#49413B] dark:bg-[#241F1B]">
              <ShoppingBag size={30} className="mx-auto mb-4 text-[#A83B3B]" />
              <h2 className="text-lg font-bold text-[#332522] dark:text-white">
                No Customer Orders Yet!
              </h2>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Your customer orders will appear here when someone places an
                order.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CustomerOrderPage;
