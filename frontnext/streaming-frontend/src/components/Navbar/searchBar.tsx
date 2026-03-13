import { GoSearch } from "react-icons/go";
import { IoIosCloseCircleOutline } from "react-icons/io";

interface SearchBarProps {
  onClose: () => void;
}

const SearchBar = ({ onClose }: SearchBarProps) => {
  return (
    <div className="flex items-center w-full max-w-[400px] bg-black text-white rounded px-4 py-2 border border-gray-500">
      <GoSearch size={20} className="text-white mr-3" />
      <input
        type="text"
        placeholder="O que você procura?"
        className="bg-transparent w-full focus:outline-none text-white placeholder-gray-400"
      />
      <div className="cursor-pointer" onClick={onClose}>
        <IoIosCloseCircleOutline  size={20} />
      </div>
    </div>
  );
};

export default SearchBar;
