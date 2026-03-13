"use client";
import { useState } from "react";
import { FaPen } from "react-icons/fa";
import { useRouter } from "next/navigation";

interface IAvatar {
  src: string;
  name: string;
}

const WhoIsWatching: IAvatar[] = [
  { src: "/avatar1.jpg", name: "Daniela" },
  { src: "/avatar2.png", name: "Camilo" },
  { src: "/avatar3.png", name: "Rodolfo" },
];

const Perfis = () => {
  const [isEditing, setIsEditing] = useState(false);
  const router = useRouter();

  const handleEditProfiles = () => {
    setIsEditing(!isEditing);
  };

  const handleAvatarClick = (name: string) => {
    if (isEditing) {
      router.push(`perfis/edite-perfil/`);
    }
  };

  const addProfile = () => {
    router.push("/perfil/criar");
  };

  return (
    <main className="flex flex-col justify-center items-center min-h-screen w-full bg-black px-4">
      <div className="max-w-[980px] w-full flex flex-col items-center justify-center">
        <div className="flex items-center mx-auto">
          <h1 className="text-white text-3xl md:text-4xl font-bold mb-10 md:mb-[70px] text-center">
            Quem está assistindo?
          </h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-5 mb-10 md:mb-24">
          {WhoIsWatching.map((avatar, index) => (
            <div
              key={index}
              className="relative flex flex-col items-center cursor-pointer"
              onClick={() => handleAvatarClick(avatar.name)}
            >
              <img
                alt="perfil"
                src={avatar.src}
                width={150}
                height={150}
                className="md:w-[200px] md:h-[200px] w-[150px] h-[150px] rounded-full mb-5"
              />
              {isEditing && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full">
                  <FaPen className="text-white w-6 h-6 md:w-10 md:h-10" />
                </div>
              )}
              <p className="text-white text-lg md:text-2xl font-semibold">
                {avatar.name}
              </p>
            </div>
          ))}
          <div
            onClick={addProfile}
            className="flex flex-col items-center cursor-pointer"
          >
            <img src="/plus.png" alt="adicionar" className="mb-5 w-[150px] h-[150px] md:w-[200px] md:h-[200px]" />
            <p className="text-white text-lg md:text-2xl font-semibold">
              Adicionar perfil
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <button
            onClick={handleEditProfiles}
            className="bg-white flex items-center justify-center w-full max-w-[183px] h-10 text-black p-3 rounded-lg font-semibold text-lg"
          >
            {isEditing ? "Concluir" : "Gerenciar perfis"}
          </button>
        </div>
      </div>
    </main>
  );
};

export default Perfis;
