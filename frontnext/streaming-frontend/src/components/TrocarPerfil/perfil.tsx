import { MdNavigateNext } from "react-icons/md";

interface ProfileItemProps {
  name: string;
  imageSrc: string;
  // onClick: () => void;
}

const Perfil = ({ name, imageSrc }: ProfileItemProps) => (
  <div className="laptop:w-[536px] flex items-center justify-center h-full w-full bg-black">
    <div
      className="flex items-center justify-between w-full cursor-pointer"
    >
      <div className="w-full ">
        <div className="flex items-center justify-between h-[60px]">
          <div className="flex items-center mb-2 ">
            <img
              src={imageSrc}
              alt={name}
              className="w-10 h-10 rounded-full mr-3 laptop:mr-3"
            />
            <span>{name}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Perfil;
