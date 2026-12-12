import { requireRole } from "@/lib/core/server";



const AdminLayoutPage = async({ children }: { children: React.ReactNode }) => {
    await requireRole("admin")
  return children
}

export default AdminLayoutPage
