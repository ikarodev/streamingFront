import { useState, useEffect } from "react";
import { FaAngleDown } from "react-icons/fa";
import { IoMdCloseCircleOutline } from "react-icons/io";

interface ToggleProps {
  onClose: () => void;
  onSelect: (option: string) => void;
  selected: string | null;
}

export const Gerenciador = ({ onClose, onSelect, selected }: ToggleProps) => {
  const options = [
    "Classificação livre",
    "Classificação até 10 anos",
    "Classificação até 12 anos",
    "Classificação até 14 anos",
    "Classificação até 16 anos",
    "Classificação até 18 anos",
  ];

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-darkGrey text-white p-5 w-[428px]">
        <div className="flex items-center justify-end">
          <button onClick={onClose} className="text-xl">
            <IoMdCloseCircleOutline size={32} />
          </button>
        </div>
        <h2 className="text-xl mb-7 font-bold flex items-center justify-center">
          Perfil infantil
        </h2>
        <div>
          {options.map((option) => (
            <div
              key={option}
              onClick={() => onSelect(option)}
              className={`flex flex-col items-center cursor-pointer py-2 px-4 mb-2 rounded-md ${
                selected === option ? "bg-yellow" : ""
              }`}
            >
              {option}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface ProfileSettingsProps {
  profileName: string;
  onSave: () => void;
}

const ProfileSettings = ({ profileName, onSave }: ProfileSettingsProps) => {
  const [selectedRating, setSelectedRating] = useState<string | null>(null);
  const [showGerenciador, setShowGerenciador] = useState(false);
  const [restrictedTitles, setRestrictedTitles] = useState<string[]>([]);
  const [newTitle, setNewTitle] = useState("");

  useEffect(() => {
    const savedRating = localStorage.getItem(`${profileName}-rating`);
    const savedTitles = localStorage.getItem(`${profileName}-titles`);
    if (savedRating) setSelectedRating(savedRating);
    if (savedTitles) setRestrictedTitles(JSON.parse(savedTitles));
  }, [profileName]);

  const handleSelect = (option: string) => {
    setSelectedRating(option);
    setShowGerenciador(false);
  };

  const handleAddTitle = () => {
    if (newTitle.trim() !== "" && !restrictedTitles.includes(newTitle)) {
      setRestrictedTitles([...restrictedTitles, newTitle]);
      setNewTitle("");
    }
  };

  const handleRemoveTitle = (title: string) => {
    setRestrictedTitles(restrictedTitles.filter((t) => t !== title));
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleAddTitle();
    }
  };

  const handleSave = () => {
    localStorage.setItem(`${profileName}-rating`, selectedRating || "");
    localStorage.setItem(`${profileName}-titles`, JSON.stringify(restrictedTitles));
    onSave();
  };

  return (
    <div className="text-white bg-black h-full">
      <div className="mb-4 relative">
        <input
          type="text"
          readOnly
          value={selectedRating || "Selecione..."}
          onClick={() => setShowGerenciador(!showGerenciador)}
          className="w-full bg-transparent border border-white py-2 px-4 rounded cursor-pointer"
        />
        <FaAngleDown
          size={15}
          className="absolute top-1/2 right-4 transform -translate-y-1/2 pointer-events-none"
        />
      </div>
      
      {showGerenciador && (
        <Gerenciador
          onClose={() => setShowGerenciador(false)}
          onSelect={handleSelect}
          selected={selectedRating}
        />
      )}
      <p className="text-[14px] font-thin mb-10">
        *Os títulos de todas as classificações serão mostrados para esse perfil.
      </p>

      <div>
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
            className="w-full bg-black border border-white py-2 px-4 rounded mb-2"
          />
        </div>
        <div>
          {restrictedTitles.map((title) => (
            <div
              key={title}
              className="flex justify-between items-center text-[12px] py-2 mb-2"
            >
              {title}
              <button onClick={() => handleRemoveTitle(title)}>
                <IoMdCloseCircleOutline size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={handleSave}
        className="w-full bg-white text-black font-bold py-2 mt-10 rounded"
      >
        Salvar ajustes
      </button>
    </div>
  );
};

export default ProfileSettings;
