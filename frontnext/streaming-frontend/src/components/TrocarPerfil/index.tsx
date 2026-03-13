import { useState } from "react";
import Perfil from "./perfil";
import Link from "next/link";
import { IoMdExit } from "react-icons/io";

const profiles = [
  { name: "Daniela", imageSrc: "/avatar1.jpg" },
  { name: "Victória", imageSrc: "/avatar2.png" },
  { name: "Camilo", imageSrc: "/avatar3.png" },
];

const TrocarPerfil = () => {
  return (
    <div className="flex flex-col h-full w-full bg-black p-2 text-white">
      <h2 className="mb-6 text-[18px] font-semibold">Trocar Perfil</h2>
      <div>
        {profiles.map((profile) => (
          <Perfil key={profile.name} imageSrc={profile.imageSrc} name={profile.name} />
        ))}
      </div>

      <Link href={"/seguranca"}>
        <div className="flex items-center mt-12 mb-4">
          <img src="/avatar4.png" alt="foto do perfil" className="w-10 h-10" />
          <button className=" bg-black text-white p-2 rounded">
            Assinaturas e configurações
          </button>
        </div>
      </Link>

      <div className="border-t border-gray-300 my-2"></div>

      <Link href={"/login"}>
        <div className="flex items-center mt-3 mb-4">
          <IoMdExit size={30} />
          <button className=" bg-black text-white p-2 rounded">
            Sair da <span className="font-bold">HANDSplay</span>
          </button>
        </div>
      </Link>
    </div>
  );
};

export default TrocarPerfil;
