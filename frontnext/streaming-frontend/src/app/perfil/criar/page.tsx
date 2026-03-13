"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FaCircleArrowLeft,
  FaCircleArrowRight,
  FaDoorOpen,
} from "react-icons/fa6";

interface IAvatar {
  id: string;
  source: string;
}

const CategoryForm = () => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [creationStep, setCreationStep] = useState<number>(0);
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);

  const avatars: IAvatar[] = [
    { id: "1", source: "/avatar1.jpg" },
    { id: "2", source: "/avatar1.jpg" },
    { id: "3", source: "/avatar1.jpg" },
    { id: "4", source: "/avatar1.jpg" },
    { id: "5", source: "/avatar1.jpg" },
    { id: "6", source: "/avatar1.jpg" },
    { id: "7", source: "/avatar1.jpg" },
    { id: "8", source: "/avatar1.jpg" },
    { id: "9", source: "/avatar1.jpg" },
    { id: "10", source: "/avatar1.jpg" },
    { id: "11", source: "/avatar1.jpg" },
  ];

  const categories: string[] = [
    "Ação",
    "Comédia",
    "Drama",
    "Suspense",
    "Terror",
    "Romance",
    "Ficção Científica",
    "Fantasia",
    "Animação",
    "Documentário",
    "Aventura",
    "Mistério",
    "Crime",
    "História",
    "Super-heróis",
    "Infantil",
    "Reality Show",
    "Anime",
  ];

  const saveAvatar = (avatar: string) => {
    setSelectedAvatar(avatar);
    setCreationStep(creationStep + 1);
  };

  const registerNewProfile = (categories: string[], avatarId: string) => {
    try {
      const body = {
        categories,
        avatarId,
      };
      console.log(body);
    } catch (error) {
      console.error(error);
    } finally {
    }
  };

  const handleCheckboxChange = (category: string) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories((prevSelectedCategories) =>
        prevSelectedCategories.filter((item) => item !== category)
      );
    } else {
      if (selectedCategories.length < 5) {
        setSelectedCategories((prevSelectedCategories) => [
          ...prevSelectedCategories,
          category,
        ]);
      }
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    setCreationStep(creationStep + 1);
    console.log("Categorias selecionadas:", selectedCategories);
  };

  if (creationStep == 0) {
    return (
      <main className="flex w-dvw min-h-screen flex-col bg-black text-white items-center justify-center gap-10 lg:gap-16 text-center">
        <div className="max-w-full px-[10px] md:max-lg:max-w-[60%] lg:px-0">
          <h2 className="font-semibold md:max-lg:text-5xl text-[28px]">
            Quais são suas preferências?
          </h2>
          <p className="text-lg">
            Selecione até 5 gêneros para montarmos o seu painel de filmes e
            séries personalizado.
          </p>
        </div>
        <form
          id="category-form"
          className="flex flex-wrap gap-4 justify-center lg:max-w-[60%] max-w-full"
          onSubmit={handleSubmit}
        >
          {categories.map((category) => (
            <label
              key={category}
              className="inline-flex items-center cursor-pointer"
            >
              <input
                type="checkbox"
                className="peer hidden"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCheckboxChange(category)}
                disabled={
                  selectedCategories.length === 5 &&
                  !selectedCategories.includes(category)
                }
              />
              <span className="bg-[#2a2a2a] text-white py-2 px-4 rounded-[20px] transition-colors duration-300 peer-checked:bg-yellow peer-checked:text-black peer-checked:font-bold">
                {category}
              </span>
            </label>
          ))}
        </form>
        <button
          type="submit"
          form="category-form"
          className="px-[10px] py-2 rounded-[4px] border-[1px] w-min self-center flex gap-[10px] items-center group transition-colors hover:bg-white"
        >
          <span className="group-hover:text-black group-hover:font-bold">
            Avançar
          </span>
          <FaCircleArrowRight className="w-[26px] h-[26px] group-hover:fill-black" />
        </button>
      </main>
    );
  }

  if (creationStep == 1) {
    return (
      <main className="w-dvw min-h-screen  bg-black text-white flex  flex-col items-center justify-center">
        <div className="max-w-full lg:max-w-[70vw] flex flex-col justify-between gap-12 items-center h-full px-3 md:max-lg:px-0">
          <h2 className="font-semibold text-[28px] md:max-lg:text-5xl text-center">
            Selecione o seu avatar
          </h2>
          <div className="flex flex-wrap gap-4 max-h-[50vh] overflow-scroll justify-center">
            {avatars.map((avatar, index) => (
              <button
                key={index}
                className="group"
                onClick={() => saveAvatar(avatar.id)}
              >
                <Image
                  key={index}
                  className="rounded-full border-4 border-grey border-hidden group-hover:border-solid md:max-lg:w-[180px] md:max-lg:h-[180px]"
                  src={avatar.source}
                  alt="Avatar"
                  width={"120"}
                  height={"120"}
                />
              </button>
            ))}
          </div>
          <button
            onClick={() => setCreationStep(creationStep - 1)}
            className="px-[10px] py-2 rounded-[4px] border-[1px] w-min self-center flex gap-[10px] items-center group transition-colors hover:bg-white"
          >
            <FaCircleArrowLeft className="w-[26px] h-[26px] group-hover:fill-black" />
            <span className="group-hover:text-black group-hover:font-bold">
              Voltar
            </span>
          </button>
        </div>
      </main>
    );
  }

  if (creationStep == 2 && selectedAvatar) {
    let finalAvatar: IAvatar | undefined = avatars.find(
      (avatar) => avatar.id == selectedAvatar
    );
    return (
      <main className="flex w-dvw min-h-screen flex-col bg-black text-white items-center justify-evenly text-center">
        <div className="w-[80%] flex flex-col lg:justify-between gap-12 items-center min-h-[75vh]">
          <h2 className="font-semibold text-[28px] lg:text-5xl">
            Resumo do seu perfil
          </h2>
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between w-full font-semibold text-h8 h-full gap-12 lg:gap-0">
            <div className="flex flex-col gap-5 items-center lg:items-center lg:justify-start lg:w-[50%]">
              <h3>Preferências</h3>
              {selectedCategories.length === 0 ? (
                <p className="font-medium text-lg">Sem preferências</p>
              ) : (
                <div className="flex gap-[10px] flex-wrap items-center justify-center w-full">
                  {selectedCategories.map((category, index) => (
                    <span
                      className="py-2 px-4 rounded-[20px] bg-yellow text-black font-bold text-p1"
                      key={index}
                    >
                      {category}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-col gap-5 items-center w-[50%]">
              <Image
                width={200}
                height={200}
                src={finalAvatar!.source}
                alt="Avatar"
                className="rounded-full border-4 border-grey border-hidden"
              />
              <h4>Rodolfo</h4>
            </div>
          </div>
          <div className="flex gap-5">
            <button
              className="px-[10px] py-2 rounded-[4px] border-[1px] w-fit self-center flex gap-[10px] items-center"
              onClick={() => setCreationStep(creationStep - 1)}
            >
              <FaCircleArrowLeft className="w-[26px] h-[26px]" />
              <span>Voltar</span>
            </button>
            <button
              className="px-[10px] py-2 rounded-[4px] border-[1px] w-fit self-center flex gap-[10px] items-center"
              onClick={() =>
                registerNewProfile(selectedCategories, selectedAvatar)
              }
            >
              <span>Entrar no HANDSPlay</span>
              <FaCircleArrowRight className="w-[26px] h-[26px]" />
            </button>
          </div>
        </div>
      </main>
    );
  } else {
    return (
      <main className="flex w-dvw min-h-screen flex-col bg-black text-white items-center justify-evenly text-center">
        <p className="text-3xl">Algo deu errado, tente novamente mais tarde!</p>
        <Link
          className="px-[10px] py-2 rounded-[4px] border-[1px] w-min self-center flex gap-[10px] items-center group transition-colors hover:bg-white"
          href={"/"}
        >
          <span className="group-hover:text-black group-hover:font-bold w-max">
            Página Inicial
          </span>
          <FaDoorOpen className="w-[26px] h-[26px] group-hover:fill-black" />
        </Link>
      </main>
    );
  }
};

export default CategoryForm;
