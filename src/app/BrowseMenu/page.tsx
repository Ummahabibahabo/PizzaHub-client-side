import { browseMenu } from "@/lib/actions/browseMenu";


import BrowseSearchPage from "./BrowseSearch";
import { MenuItem } from "../type.ts";

interface BrowseMenuProps {
  searchParams: Promise<{ category?: string }>;
}

const BrowseMenuPage = async ({ searchParams }: BrowseMenuProps) => {
  const { category } = await searchParams;
  const browseData: MenuItem[] = await browseMenu();
  

  return (
    <section className="bg-[#FCFAF5] px-4 py-12 md:px-8 lg:px-12">
      <div>
        <BrowseSearchPage
          browseData={browseData}
          initialCategory={category || "All"}
          
        />
      </div>
    </section>
  );
};

export default BrowseMenuPage;
