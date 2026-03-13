import { FaPlay } from "react-icons/fa6";
import { FiPlusCircle } from "react-icons/fi";
import { GoPlus } from "react-icons/go";

export const ButtonWhatch = () => {
  return (
    <button className="bg-white justify-center text-black rounded-md mobile:rounded text-[12px] mobile:w-full mobile:h-10 lg:h-11 lg:w-[141px] lg:text-lg mobile:text-[16px] font-semibold flex px-2 py-1 items-center hover:bg-white hover:bg-opacity-30">
      <FaPlay size={20} className="mr-1" />
      Assistir
    </button>
  );
};

export const MyListButton = () => {
  return (
    <button className="bg-gray-500 laptop:flex text-white lg:rounded-full mobile:rounded mobile:w-full mobile:h-10 lg:w-11 lg:h-11 text-[12px] lg:text-lg font-semibold flex items-center justify-center hover:bg-white hover:bg-opacity-30">
          <FiPlusCircle size={28} className="mobile:hidden lg:flex" />
          <GoPlus size={28} className="mobile:flex lg:hidden" />
          <span className="text-[16px] lg:hidden">Minha Lista</span>
        </button>
  )
}