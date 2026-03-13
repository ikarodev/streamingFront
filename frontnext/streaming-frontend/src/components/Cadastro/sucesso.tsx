import { HiArrowRightCircle } from "react-icons/hi2";

const Sucesso = () => {
  return (
    <div className="relative z-10 p-8 rounded-lg text-center max-w-xl">
      <div className="mb-12 flex justify-center">
        <img src="/checked.png" alt="checked" />
      </div>

      <h1 className="text-white text-3xl font-bold mb-9">
        Assinatura realizada com sucesso!
      </h1>
      <p className="text-gray-300">
        Estamos felizes em ter você conosco =)
      </p>
      <p className="text-gray-300 mb-10">
      Configure seu perfil e assista seus programas favoritos!!
      </p>
      <a className="flex items-center" href="/perfil/criar">
        <button className="bg-yellow flex items-center justify-center w-full h-10 text-black py-3 rounded-lg font-bold text-lg hover:bg-yellow-600 transition">
          Configure o perfil <HiArrowRightCircle size={26} className="ml-2" />
        </button>
      </a>
    </div>
  );
};

export default Sucesso;
