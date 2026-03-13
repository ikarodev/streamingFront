import { useState } from "react";
import { BotaoVoltar } from "../ContaMobile/botaoVoltar";
import Perfil from "./perfil";
import ProfileSettings from "./gerenciador";

interface ProfileItemProps {
  onCancel: () => void;
}

const profiles = [
  { name: "Daniela", imageSrc: "/avatar1.jpg" },
  { name: "Victória", imageSrc: "/avatar2.png" },
  { name: "Camilo", imageSrc: "/avatar3.png" },
];

const Perfis = ({ onCancel }: ProfileItemProps) => {
  const [selectedProfile, setSelectedProfile] = useState<{
    name: string;
    imageSrc: string;
  } | null>(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const handleSave = () => {
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 3000);
    setSelectedProfile(null);
  };

  const handleProfileClick = (profile: { name: string; imageSrc: string }) => {
    setSelectedProfile(profile);
  };

  const handleBack = () => {
    setSelectedProfile(null);
  };

  return (
    <div className="w-full laptop:w-[536px] laptop:mr-[100px]">
      {!selectedProfile ? (
        <>
          <BotaoVoltar onClick={onCancel} />
          {showSuccessMessage && (
            <div className="bg-green-500 text-white p-2 rounded mb-4">
              Ajuste salvo com sucesso!
            </div>
          )}
          <p className="text-[20px] font-bold mb-5">
            Selecione o perfil para edição:
          </p>
          <div className="rounded w-full bg-darkGrey p-4">
            {profiles.map((profile) => (
              <Perfil
                key={profile.name}
                name={profile.name}
                imageSrc={profile.imageSrc}
                onClick={() => handleProfileClick(profile)}
                onCancel={onCancel}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="laptop:w-[536px] laptop:mr-[100px]">
          <BotaoVoltar onClick={handleBack} />
          <div className="flex items-center mb-5">
            <img
              src={selectedProfile.imageSrc}
              alt={selectedProfile.name}
              className="w-14 h-14 rounded-full mr-3"
            />
            <span>{selectedProfile.name}</span>
          </div>
          <p className="text-[20px] font-semibold mb-5">
            Selecione a classificação etária do perfil de{" "}
            <span>{selectedProfile.name}</span>
          </p>
          <ProfileSettings profileName={selectedProfile.name} onSave={handleSave} />
        </div>
      )}
    </div>
  );
};

export default Perfis;
