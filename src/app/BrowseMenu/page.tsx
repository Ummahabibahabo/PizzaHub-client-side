import { browseMenu } from "@/lib/actions/browseMenu";

import BrowseSearchPage from "./BrowseSearch";
import { MenuItem } from "../type.ts";

const BrowseMenuPage = async () => {
  const browseData: MenuItem[] = await browseMenu();

  return (
    <section className="bg-[#FCFAF5] px-4 py-12 md:px-8 lg:px-12">
      <div>
        <BrowseSearchPage browseData={browseData} />
      </div>
    </section>
  );
};

export default BrowseMenuPage;
