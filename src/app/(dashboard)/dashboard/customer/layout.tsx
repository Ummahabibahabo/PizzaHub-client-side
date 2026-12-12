import { requireRole } from "@/lib/core/server";



const CustomerLayoutPage = async({ children }: { children: React.ReactNode }) => {
    await requireRole("customer")
  return children
}

export default CustomerLayoutPage
