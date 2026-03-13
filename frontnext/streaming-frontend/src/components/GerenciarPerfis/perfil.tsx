import { MdNavigateNext } from "react-icons/md";
import { BotaoVoltar } from "../ContaMobile/botaoVoltar";

interface ProfileItemProps {
  name: string;
  imageSrc: string;
  onClick: () => void;
  onCancel: () => void;
}

const Perfil = ({ name, imageSrc, onClick, onCancel }: ProfileItemProps) => (
  <div className="laptop:mr-[100px] flex items-center justify-center h-full w-full bg-darkGrey">
    <div
      onClick={onClick}
      className="flex items-center justify-between w-full cursor-pointer"
    >
      <div className="w-full ">
        <div className="flex items-center justify-between h-[80px]">
          <div className="flex items-center my-2">
            <img
              src={imageSrc}
              alt={name}
              className="w-14 h-14 rounded-full mr-3"
            />
            <span>{name}</span>
          </div>
          <MdNavigateNext size={20} />
        </div>
        <div className="border-t border-gray-300 my-2"></div>
      </div>
    </div>
  </div>
);

export default Perfil;
