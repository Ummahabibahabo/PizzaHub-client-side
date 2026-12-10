import { getAllTransactions } from "@/lib/actions/adminTransaction";
import {
  CreditCard,
  Crown,
  CalendarDays,
  Mail,
  User,
  Receipt,
} from "lucide-react";

type Transaction = {
  _id: string;
  userId: string;
  vendorName: string;
  vendorEmail: string;
  plan: string;
  amount: number;
  currency: string;
  payment_status: string;
  status: string;
  sessionId: string;
  createdAt: string;
};

const AdminTransactionsPage = async () => {
  const response = await getAllTransactions();

  const transactions: Transaction[] = response?.data || [];

  const formatAmount = (amount: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency?.toUpperCase() || "USD",
    }).format(amount / 100);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className=" bg-[#FCFAF5] dark:bg-[#171717] p-4 sm:p-6 lg:p-8">
      <div>
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-[#A83B3B] flex items-center justify-center">
              <Receipt className="text-white" size={25} />
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#29211D] dark:text-white">
                Transactions
              </h1>

              <p className="text-sm text-[#8B7D74] dark:text-gray-400">
                View all vendor subscription payments
              </p>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-white dark:bg-[#222] border border-[#E8DED4] dark:border-gray-700 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#8B7D74] dark:text-gray-400">
                  Total Transactions
                </p>

                <h2 className="text-3xl font-bold text-[#29211D] dark:text-white mt-2">
                  {transactions.length}
                </h2>
              </div>

              <CreditCard size={30} className="text-[#A83B3B]" />
            </div>
          </div>

          <div className="bg-white dark:bg-[#222] border border-[#E8DED4] dark:border-gray-700 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#8B7D74] dark:text-gray-400">
                  Successful Transactions
                </p>

                <h2 className="text-3xl font-bold text-green-600 mt-2">
                  {
                    transactions.filter(
                      (item) => item.payment_status === "paid",
                    ).length
                  }
                </h2>
              </div>

              <Crown size={30} className="text-green-600" />
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white dark:bg-[#222] border border-[#E8DED4] dark:border-gray-700 rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-[#E8DED4] dark:border-gray-700">
            <h2 className="text-lg font-bold text-[#29211D] dark:text-white">
              All Vendor Payments
            </h2>

            <p className="text-sm text-[#8B7D74] dark:text-gray-400 mt-1">
              Payment records are view-only.
            </p>
          </div>

          {transactions.length === 0 ? (
            <div className="py-16 text-center">
              <CreditCard size={45} className="mx-auto text-[#C6B5AA] mb-4" />

              <h3 className="text-lg font-bold text-[#29211D] dark:text-white">
                No Transactions Found
              </h3>

              <p className="text-sm text-[#8B7D74] dark:text-gray-400 mt-2">
                Vendor subscription payments will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[950px]">
                <thead className="bg-[#FCFAF5] dark:bg-[#292929]">
                  <tr className="text-xs uppercase tracking-wider text-[#786C64] dark:text-gray-300">
                    <th className="px-5 py-4">Vendor</th>
                    <th className="px-5 py-4">Vendor Email</th>
                    <th className="px-5 py-4">Plan</th>
                    <th className="px-5 py-4">Amount</th>
                    <th className="px-5 py-4">Payment Status</th>
                    <th className="px-5 py-4">Transaction Date</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#E8DED4] dark:divide-gray-700">
                  {transactions.map((transaction) => (
                    <tr
                      key={transaction._id}
                      className="hover:bg-[#FCFAF5] dark:hover:bg-[#292929] transition"
                    >
                      {/* Vendor Name */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <User size={17} className="text-[#A83B3B]" />

                          <span className="font-semibold text-[#29211D] dark:text-white">
                            {transaction.vendorName || "Unknown Vendor"}
                          </span>
                        </div>
                      </td>

                      {/* Vendor Email */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-[#786C64] dark:text-gray-300">
                          <Mail size={15} />

                          {transaction.vendorEmail}
                        </div>
                      </td>

                      {/* Plan */}
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 text-amber-700 px-3 py-1.5 text-xs font-bold">
                          <Crown size={14} />
                          {transaction.plan}
                        </span>
                      </td>

                      {/* Amount */}
                      <td className="px-5 py-4 font-bold text-[#A83B3B]">
                        {formatAmount(transaction.amount, transaction.currency)}
                      </td>

                      {/* Payment Status */}
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${
                            transaction.payment_status === "paid"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {transaction.payment_status}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-[#786C64] dark:text-gray-300">
                          <CalendarDays size={16} />

                          {formatDate(transaction.createdAt)}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Read Only Notice */}
        <div className="mt-5 flex items-center gap-2 text-sm text-[#8B7D74] dark:text-gray-400">
          <CreditCard size={17} />

          <p>
            Admin can view transaction records but cannot edit payment
            information or payment status.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminTransactionsPage;
