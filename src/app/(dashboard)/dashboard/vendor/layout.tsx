import { requireRole } from "@/lib/core/server";



const VendorLayoutPage = async({ children }: { children: React.ReactNode }) => {
    await requireRole("vendor")
  return children
}

export default VendorLayoutPage
