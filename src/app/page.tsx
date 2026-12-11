import { getCategoryCounts, getFeaturedMenus } from "@/lib/actions/browseMenu";
import HeroBanner from "@/components/home/HeroBanner";
import FeaturedMenuSection from "@/components/home/FeaturedMenuSection";
import PizzaCategoriesSection from "@/components/home/PizzaCategoriesSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import { CategoryCount, MenuItem } from "./type.ts";

export const dynamic = "force-dynamic";

export default async function Home() {
  const featuredMenus: MenuItem[] = await getFeaturedMenus();
  const categoryCounts: CategoryCount[] = await getCategoryCounts();

  return (
    <div className="py-8">
      {/* Banner Section */}
      <HeroBanner />

      {/* Dynamic Section 1: Featured Menu Items */}
      <FeaturedMenuSection featuredMenus={featuredMenus} />

      {/* Dynamic Section 2: Pizza Categories */}
      <PizzaCategoriesSection categoryCounts={categoryCounts} />

      {/* Extra Section 1: Why Choose PizzaHub? */}
      <WhyChooseSection />

      {/* Extra Section 2: How PizzaHub Works */}
      <HowItWorksSection />
    </div>
  );
}
