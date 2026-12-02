import { ChevronDown, ArrowDownWideNarrow } from "lucide-react";
interface SortByProps {
  sortPrice: string;
  setSortPrice: (price: string) => void;
}
const SortByPrice = ({ sortPrice, setSortPrice }: SortByProps) => {
  return (
    <div className="relative w-full min-w-0 sm:w-64">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F9EDE7] text-[#A83B3B]">
        <ArrowDownWideNarrow size={20} />
      </div>

      <select
        value={sortPrice}
        onChange={(e) => setSortPrice(e.target.value)}
        className="block w-full min-w-0 cursor-pointer appearance-none rounded-2xl border border-[#E8DED4] bg-[#FCFAF5] py-4 pl-[62px] pr-12 text-sm font-semibold text-[#51443E] shadow-sm outline-none transition-all hover:border-[#C98778] focus:border-[#A83B3B] focus:ring-4 focus:ring-[#A83B3B]/10"
      >
        <option value="" disabled>
          Sort By Price
        </option>
        <option value="high-to-low">Price: High to Low</option>
        <option value="low-to-high">Price: Low to High</option>
      </select>

      <ChevronDown
        size={19}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#A83B3B]"
      />
    </div>
  );
};

export default SortByPrice;
