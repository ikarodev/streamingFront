import { useState } from "react";
import { IoArrowBack } from "react-icons/io5";

interface BackButtonProps {
  onClick: () => void;
}
export function BotaoVoltar({ onClick }: BackButtonProps) {
  return (
    <div
      className="flex items-center ml-2 mb-7 cursor-pointer"
      onClick={onClick}
    >
      <div className=" w-5 h-5 flex items-center justify-center bg-white rounded-full mr-2">
        <IoArrowBack size={24} color="black" className="cursor-pointer" />
      </div>
      <h2 className="text-sm font-light">Voltar</h2>
    </div>
  );
}
