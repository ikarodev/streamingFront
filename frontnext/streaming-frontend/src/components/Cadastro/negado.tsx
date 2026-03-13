import { HiArrowRightCircle } from "react-icons/hi2";

const Negado = () => {
  return (
    <div className="relative z-10 p-8 rounded-lg text-center max-w-xl">
      <div className="mb-12 flex justify-center">
        <img src="/error.png" alt="checked" />
      </div>

      <h1 className="text-white text-3xl font-bold mb-9">Pagamento recusado</h1>
      <p className="text-gray-300">Houve um problema ao processar seu pagamento.</p>
      <p className="text-gray-300 mb-10">
      Não se preocupe, isso acontece. É fácil de resolver e em
      breve você vai ter acesso aos conteúdos que você gosta.
      </p>
      <a className="flex items-center" href="/cadastro/assinatura">
        <button className="bg-yellow flex items-center justify-center w-full h-10 text-black py-3 rounded-lg font-bold text-lg hover:bg-yellow-600 transition">
          Tentar assinar novamente <HiArrowRightCircle size={26} className="ml-2" />
        </button>
      </a>
    </div>
  );
};

export default Negado;
