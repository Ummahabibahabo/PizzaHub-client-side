import { MapPin, ChevronDown } from "lucide-react";
interface FilterByLocationProps {
  selectLocation: string;
  onLocationChange: (location: string) => void;
}
const FilterByLocationPage = ({
  selectLocation,
  onLocationChange,
}: FilterByLocationProps) => {
  return (
    <div className="w-full sm:w-72">
      <div className="group relative">
        {/* Location Icon */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F9EDE7] text-[#A83B3B] transition-colors group-hover:bg-[#F3E1D8]">
          <MapPin size={20} strokeWidth={2} />
        </div>

        {/* Select Dropdown */}
        <select
          defaultValue=""
          value={selectLocation}
          onChange={(e) => onLocationChange(e.target.value)}
          className="w-full cursor-pointer appearance-none rounded-2xl border border-[#E8DED4] bg-[#FCFAF5] py-4 pl-[62px] pr-12 text-sm font-semibold text-[#51443E] shadow-sm outline-none transition-all duration-200 hover:border-[#C98778] hover:bg-white focus:border-[#A83B3B] focus:bg-white focus:ring-4 focus:ring-[#A83B3B]/10"
        >
          <option value="" disabled>
            Select Location
          </option>
          <option value="Dhaka">Dhaka</option>
          <option value="Chattogram">Chattogram</option>
          <option value="Cumilla">Cumilla</option>
          <option value="Sylhet">Sylhet</option>
          <option value="Cox's Bazar">Cox's Bazar</option>
          <option value="Rajshahi">Rajshahi</option>
          <option value="Khulna">Khulna</option>
          <option value="Barishal">Barishal</option>
          <option value="Rangpur">Rangpur</option>
          <option value="Mymensingh">Mymensingh</option>
        </select>

        {/* Dropdown Icon */}
        <ChevronDown
          size={19}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#A83B3B] transition-transform group-hover:text-[#852D2D]"
        />
      </div>
    </div>
  );
};

export default FilterByLocationPage;
