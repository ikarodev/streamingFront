"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image"; // Supondo que você está usando Next.js
import { Gerenciador } from "@/components/GerenciarPerfis/gerenciador";
import { FaAngleDown } from "react-icons/fa6";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { FaCheckCircle, FaRegTrashAlt } from "react-icons/fa";
import { IoArrowBack, IoArrowBackCircle } from "react-icons/io5";
import Buttons from "@/components/ContaMobile/buttons";

interface PropsModal {
  onCancel: () => void;
  onDelete: () => void;
}

const EditarPerfil = () => {
  const router = useRouter();
  const [name, setName] = useState("Rodolfo");
  const [language, setLanguage] = useState("Português");
  const [showGerenciador, setShowGerenciador] = useState(false);
  const [selectedRating, setSelectedRating] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [restrictedTitles, setRestrictedTitles] = useState<string[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleAddTitle();
    }
  };

  const handleAddTitle = () => {
    if (newTitle.trim() !== "" && !restrictedTitles.includes(newTitle)) {
      setRestrictedTitles([...restrictedTitles, newTitle]);
      setNewTitle("");
    }
  };
  const handleSelect = (option: string) => {
    setSelectedRating(option);
    setShowGerenciador(false);
  };

  const handleSave = () => {
    console.log("Perfil salvo!");
  };

  const handleRemoveTitle = (title: string) => {
    setRestrictedTitles(restrictedTitles.filter((t) => t !== title));
  };

  const handleCancel = () => {
    router.back();
  };

  const closeModal = () => {
    setShowDeleteModal(false);
  };

  const handleDelete = () => {
    setShowDeleteModal(true);
    router.back();
  };

  return (
    <div className="min-h-screen flex flex-col p-10 justify-center items-center text-white">
      <h1 className="text-3xl font-bold">Editar perfil</h1>

      <div className="laptop:flex p-8">
        <div className="flex flex-col items-center mb-6 mr-5">
          <Image
            src="/avatar1.jpg"
            alt="avatar"
            width={200}
            height={200}
            className="rounded-full mb-4"
          />
        </div>

        <div>
          <div className="mb-4 relative">
            <label
              className={`absolute left-3 top-1 transform text-white text-xs`}
            >
              Nome:
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="peer w-full pt-6 pb-2 px-3 rounded bg-[#000] border text-white transition-all duration-300 ease-in-out focus:outline-none focus:ring-1 focus:ring-yellow"
            />
          </div>

          <div className="mb-10 relative">
            <label className="absolute left-3 top-1 transform text-white text-xs">
              Idioma
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="peer w-full pt-6 pb-2 px-3 rounded bg-[#000] border text-white transition-all duration-300 ease-in-out focus:outline-none focus:ring-1 focus:ring-yellow"
            >
              <option>Português</option>
              <option>Inglês</option>
              <option>Espanhol</option>
            </select>
          </div>

          <div className="border-b border-darkGrey mb-10"></div>

          <div className="mb-4 relative">
            <h2 className="block mb-5 text-xl font-medium">
              Selecione a classificação etária para este perfil{" "}
            </h2>
            <input
              type="text"
              readOnly
              value={selectedRating || "Selecione..."}
              onClick={() => setShowGerenciador(!showGerenciador)}
              className="w-full laptop:w-[286px] bg-transparent border border-white py-2 px-4 rounded cursor-pointer"
            />
            <FaAngleDown
              size={15}
              className="absolute bottom-2 laptop:left-64 right-3 transform -translate-y-1/2 pointer-events-none"
            />
          </div>

          <p className="text-xs mb-10">
            *Os títulos de todas as classificações <br />
            serão mostrados para esse perfil
          </p>

          {showGerenciador && (
            <Gerenciador
              onClose={() => setShowGerenciador(false)}
              onSelect={handleSelect}
              selected={selectedRating}
            />
          )}

          <div className="mb-10">
            <h3 className="bg-black text-lg mb-2">Títulos restringidos</h3>
            <p className="text-sm mb-2">
              Não mostrar títulos específicos para esse perfil
            </p>
            <div>
              <input
                type="text"
                placeholder="Informe o nome da série ou filme"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full laptop:w-[286px] bg-black border border-white py-2 px-4 rounded mb-2"
              />
            </div>
            <div>
              {restrictedTitles.map((title) => (
                <div
                  key={title}
                  className="w-[286px] flex justify-between items-center text-[12px] py-2 mb-2"
                >
                  {title}
                  <button onClick={() => handleRemoveTitle(title)}>
                    <IoMdCloseCircleOutline size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="border-b border-darkGrey mb-10"></div>

          <div className="mb-6">
            <label className="block mb-2 text-sm font-medium">
              Controles de início automático
            </label>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="playNext" className="h-4 w-4" />
              <label htmlFor="playNext" className="text-sm">
                Reproduzir o próximo episódio automaticamente
              </label>
            </div>
            <div className="flex items-center space-x-2 mt-2">
              <input type="checkbox" id="previewAuto" className="h-4 w-4" />
              <label htmlFor="previewAuto" className="text-sm">
                Iniciar visualizações automaticamente
              </label>
            </div>
          </div>

          <div className="laptop:flex w-full laptop:space-x-3 laptop:laptop:space-y-0 space-y-3">
            <button
              onClick={handleSave}
              className="w-full flex items-center justify-center bg-yellow text-black p-2 rounded font-semibold "
            >
              Concluir <FaCheckCircle size={26} className="ml-2" />
            </button>
            <button
              onClick={handleCancel}
              className="w-full flex items-center justify-center bg-black text-white p-2 rounded font-semibold border border-white"
            >
              <IoArrowBackCircle color="black" size={26} className="mr-2" />
              Cancelar
            </button>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="w-full flex items-center justify-center bg-black border border-white text-white p-2 rounded font-semibold"
            >
              Excluir <FaRegTrashAlt className="ml-2" />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`items-center justify-center w-full h-full absolute top-0 left-0 ${
          showDeleteModal ? "flex" : "hidden"
        }`}
      >
        <div className=" z-10">
          <DeleteModal onCancel={closeModal} onDelete={handleDelete} />
        </div>
      <div
        onClick={closeModal}
        className="w-full min-h-screen h-full fixed bg-black opacity-60"
      ></div>
      </div>
    </div>
  );
};

export default EditarPerfil;

function DeleteModal({ onDelete, onCancel }: PropsModal) {
  return (
    <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 laptop:w-[500px] w-[350px] rounded-md px-5 py-2 flex flex-col items-center justify-center bg-darkGrey z-50">
      <div className="w-full flex items-center justify-end">
        <button onClick={onCancel}>
          <IoMdCloseCircleOutline size={30} />
        </button>
      </div>

      <h1 className="text-2xl font-bold mb-2">Tem certeza que deseja excluir este perfil?</h1>

      <p>
        Todo o histórico deste perfil, inclusive a Minha lista, avaliações e
        atividades recentes, serão apagadas para sempre e você não terá mais
        acesso a eles.
      </p>
    
      <div className="w-full laptop:flex laptop:justify-center laptop:mt-0 mt-5">
        <Buttons children="Excluir" onNext={onDelete} onCancel={onCancel} />
      </div>
    </div>
  );
}

