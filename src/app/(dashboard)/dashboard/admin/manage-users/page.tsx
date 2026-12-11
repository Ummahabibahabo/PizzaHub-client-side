import { getAllUsers } from "@/lib/actions/user";
import ManageUsersTable from "./ManageUsersTable";

const ManageUsersPage = async () => {
  const allUsers = await getAllUsers();

  return (
    <div className="min-h-screen bg-[#FCFAF5] px-4 py-8 dark:bg-[#171717] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#A83B3B] dark:text-red-400">
            Admin Dashboard
          </p>

          <h1 className="text-2xl font-bold text-[#29211D] dark:text-white sm:text-3xl">
            Manage Users
          </h1>

          <p className="mt-2 text-sm text-[#8B7D74] dark:text-gray-400">
            View and manage all registered PizzaHub users from one place.
          </p>
        </div>

        {/* Users Table */}
        <ManageUsersTable users={allUsers} />
      </div>
    </div>
  );
};

export default ManageUsersPage;
