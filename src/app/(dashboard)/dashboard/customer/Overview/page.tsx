import { myOrderPage } from "@/lib/actions/myOrder";
import { Order } from "@/app/type";
import {
  ShoppingBag,
  Clock3,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
  Utensils,
  Store,
} from "lucide-react";
import Link from "next/link";

const CustomerOverviewPage = async () => {
  const customerOrdersData: Order[] = (await myOrderPage()) || [];

  const totalOrders = customerOrdersData.length;

  const pendingOrders = customerOrdersData.filter(
    (order) => order.orderStatus === "Pending",
  );

  const acceptedOrders = customerOrdersData.filter(
    (order) => order.orderStatus === "Accepted",
  );

  const rejectedOrders = customerOrdersData.filter(
    (order) => order.orderStatus === "Rejected",
  );

  const stats = [
    {
      title: "Total Orders",
      count: totalOrders,
      subtitle: "All placed orders",
      icon: ShoppingBag,
      bg: "bg-[#F5E5E2]",
      iconBg: "bg-[#EBD3CF]",
      text: "text-[#795451]",
    },
    {
      title: "Pending Orders",
      count: pendingOrders.length,
      subtitle: "Waiting for response",
      icon: Clock3,
      bg: "bg-[#FFF8EA]",
      iconBg: "bg-[#F8E9C9]",
      text: "text-[#9C681A]",
    },
    {
      title: "Accepted Orders",
      count: acceptedOrders.length,
      subtitle: "Successfully accepted",
      icon: CheckCircle2,
      bg: "bg-[#EDF7EF]",
      iconBg: "bg-[#D8EEDD]",
      text: "text-[#347C4E]",
    },
    {
      title: "Rejected Orders",
      count: rejectedOrders.length,
      subtitle: "Not accepted by vendors",
      icon: XCircle,
      bg: "bg-[#FFF0EF]",
      iconBg: "bg-[#F9DAD7]",
      text: "text-[#B84646]",
    },
  ];

  const orderGroups = [
    {
      title: "Accepted Orders",
      description: "Your orders accepted by vendors",
      orders: acceptedOrders,
      icon: CheckCircle2,
      color: "#37875A",
      bg: "bg-[#EDF7EF]",
      badge: "bg-[#E2F2E6] text-[#37875A]",
      empty: "No accepted orders yet.",
    },
    {
      title: "Pending Orders",
      description: "Waiting for vendor confirmation",
      orders: pendingOrders,
      icon: Clock3,
      color: "#B77B21",
      bg: "bg-[#FFF8EA]",
      badge: "bg-[#FFF1D8] text-[#B77B21]",
      empty: "No pending orders.",
    },
    {
      title: "Rejected Orders",
      description: "Orders not accepted by vendors",
      orders: rejectedOrders,
      icon: XCircle,
      color: "#C34B4B",
      bg: "bg-[#FFF0EF]",
      badge: "bg-[#FBE8E8] text-[#C34B4B]",
      empty: "No rejected orders.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FCFAF5] p-4 transition-colors duration-300 md:p-7 lg:p-9 dark:bg-[#171514]">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Welcome Header */}
        <div className="relative overflow-hidden rounded-3xl bg-[#873131] p-6 text-white shadow-lg md:p-9">
          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="mb-4 flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-medium text-white/90">
                <Utensils size={15} />
                PizzaHub Customer Panel
              </div>

              <h1 className="text-3xl font-bold md:text-4xl">Order Overview</h1>

              <p className="mt-3 max-w-lg text-sm leading-6 text-white/75">
                Keep track of your food orders, check vendor responses, and stay
                updated on every order.
              </p>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm md:min-w-[180px]">
              <p className="text-sm text-white/75">Total Orders</p>
              <h2 className="mt-2 text-5xl font-bold">{totalOrders}</h2>
              <p className="mt-2 text-xs text-white/70">Orders placed by you</p>
            </div>
          </div>

          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="absolute -bottom-28 right-48 h-64 w-64 rounded-full border-[35px] border-white/5" />
        </div>

        {/* Statistics Cards */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-[#352B29] dark:text-[#F5E5E4]">
              Order Statistics
            </h2>
            <p className="mt-1 text-sm text-[#8B7D76] dark:text-[#A89A94]">
              A quick summary of your order activities.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className={`${item.bg} rounded-2xl border border-[#E8DED4]/70 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md dark:border-[#514943]`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`rounded-xl p-3 ${item.iconBg}`}>
                      <Icon size={24} className={item.text} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className={`${item.text} opacity-60`}
                    />
                  </div>

                  <h3 className={`mt-5 text-3xl font-bold ${item.text}`}>
                    {item.count}
                  </h3>

                  <p className={`mt-1 font-semibold ${item.text}`}>
                    {item.title}
                  </p>

                  <p className={`mt-2 text-xs opacity-75 ${item.text}`}>
                    {item.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Vendor Responses */}
        <section>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-xl font-bold text-[#352B29] md:text-2xl dark:text-[#F5E5E4]">
                Vendor Order Responses
              </h2>

              <p className="mt-2 text-sm text-[#8B7D76] dark:text-[#A89A94]">
                Check which vendors accepted, rejected, or are reviewing your
                orders.
              </p>
            </div>

            <Link
              href="/dashboard/customer/my-orders"
              className="flex w-fit items-center gap-2 text-sm font-semibold text-[#A83B3B] hover:underline dark:text-[#E3A6A6]"
            >
              View All Orders
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            {orderGroups.map((group) => {
              const Icon = group.icon;

              return (
                <div
                  key={group.title}
                  className="overflow-hidden rounded-2xl border border-[#E8DED4] bg-white shadow-sm transition-colors duration-300 dark:border-[#3F3935] dark:bg-[#24211F]"
                >
                  {/* Section Header */}
                  <div className="border-b border-[#F0EAE4] p-5 dark:border-[#3F3935]">
                    <div className="flex items-center gap-3">
                      <div className={`rounded-xl p-3 ${group.bg}`}>
                        <Icon size={23} style={{ color: group.color }} />
                      </div>

                      <div>
                        <h3 className="font-bold text-[#352B29] dark:text-[#F5E5E4]">
                          {group.title}
                        </h3>

                        <p className="mt-1 text-xs text-[#968780] dark:text-[#A89A94]">
                          {group.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-xs font-medium text-[#8B7D76] dark:text-[#A89A94]">
                        Total Orders
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${group.badge}`}
                      >
                        {group.orders.length} Orders
                      </span>
                    </div>
                  </div>

                  {/* Vendor Order List */}
                  <div className="space-y-4 p-5">
                    {group.orders.length === 0 ? (
                      <div className="py-9 text-center">
                        <Icon
                          size={34}
                          className="mx-auto opacity-40"
                          style={{ color: group.color }}
                        />

                        <p className="mt-3 text-sm text-[#8B7D76] dark:text-[#A89A94]">
                          {group.empty}
                        </p>
                      </div>
                    ) : (
                      group.orders.map((order) => (
                        <div
                          key={order._id}
                          className="rounded-xl border border-[#F0EAE4] bg-[#FFFEFC] p-3 transition hover:border-[#DCC9BD] hover:shadow-sm dark:border-[#49413C] dark:bg-[#302C29] dark:hover:border-[#66534B]"
                        >
                          {/* Menu Information */}
                          <div className="flex gap-3">
                            <img
                              src={order.itemImage}
                              alt={order.itemName}
                              className="h-[76px] w-[76px] rounded-xl object-cover"
                            />

                            <div className="min-w-0 flex-1">
                              <h4 className="line-clamp-2 text-sm font-bold text-[#352B29] dark:text-[#F5E5E4]">
                                {order.itemName}
                              </h4>

                              <p className="mt-1 text-xs text-[#968780] dark:text-[#A89A94]">
                                {order.category}
                              </p>

                              <span
                                className={`mt-2 inline-flex rounded-full px-3 py-1 text-[10px] font-bold ${group.badge}`}
                              >
                                {order.orderStatus}
                              </span>
                            </div>
                          </div>

                          {/* Vendor Details */}
                          <div className="mt-4 flex items-center gap-3 border-t border-[#F0EAE4] pt-3 dark:border-[#49413C]">
                            {order.vendorImage ? (
                              <img
                                src={order.vendorImage}
                                alt={order.vendorName}
                                className="h-10 w-10 rounded-full border-2 border-[#F0EAE4] object-cover dark:border-[#514943]"
                              />
                            ) : (
                              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5E5E2] text-[#985F5B]">
                                <Store size={18} />
                              </div>
                            )}

                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] text-[#9A8B84] dark:text-[#A89A94]">
                                Vendor
                              </p>

                              <p className="truncate text-xs font-bold text-[#554440] dark:text-[#E7D9D4]">
                                {order.vendorName}
                              </p>
                            </div>

                            <div className="text-right">
                              <p className="text-[10px] text-[#9A8B84] dark:text-[#A89A94]">
                                Order Total
                              </p>

                              <p className="text-sm font-bold text-[#A83B3B] dark:text-[#E3A6A6]">
                                ৳{order.totalPrice}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default CustomerOverviewPage;
