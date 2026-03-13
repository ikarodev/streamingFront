import { useState } from "react";
import { CiCreditCard1 } from "react-icons/ci";
import { FaRegTrashAlt } from "react-icons/fa";
import { MdNavigateNext } from "react-icons/md";
import Planos from "./planos";
import Excluir from "./excluir";
import Pagamentos from "./pagamentos";

const paymentData = [
  { date: "05/05/2024", plan: "HANDPlay Plus", paymentMethod: "MasterCard 3" },
  { date: "05/04/2024", plan: "HANDPlay Plus", paymentMethod: "MasterCard 3" },
  { date: "05/03/2024", plan: "HANDPlay Plus", paymentMethod: "MasterCard 3" },
  { date: "05/02/2024", plan: "HANDPlay Standard", paymentMethod: "MasterCard 10" },
  { date: "05/01/2024", plan: "HANDPlay Standard", paymentMethod: "MasterCard 10" },
  { date: "05/12/2023", plan: "HANDPlay Standard", paymentMethod: "Visa 5433" },
  { date: "05/11/2023", plan: "HANDPlay Standard", paymentMethod: "Visa 5433" },
];

const Assinatura = () => {
  const [viewAssinatura, setViewAssinatura] = useState(false);
  const [viewExluir, setViewExcluir] = useState(false);
  const [viewPagamentos, setViewPagamentos] = useState(false);

  if (viewAssinatura) {
    return <Planos onCancel={() => setViewAssinatura(false)} />;
  }

  if (viewExluir) {
    return <Excluir onCancel={() => setViewExcluir(false)} />;
  }

  if (viewPagamentos) {
    return <Pagamentos data={paymentData} onCancel={() => setViewPagamentos(false)} />;
  }

  return (
    <div className="laptop:w-[536px] laptop:mr-[100px]">
      <h1 className="text-[30px] mb-10 laptop:text-[40px]">Assinatura</h1>

      <div className="mb-10">
        <p className="text-[16px] mb-2 font-thin">Detalhes da assinatura</p>
        <div className="flex flex-col bg-zinc-800 p-4 rounded mb-4">
          <div>
            <p className="text-[18px] mb-2 font-bold">Plano Standards</p>
            <p className="text-[16px] mb-2 font-thin">
              Resolução de vídeo 1080p, assistir sem anúncios e muito mais.
            </p>
          </div>
          <div className="border-t border-gray-300 my-3"></div>
          <div
            onClick={() => setViewAssinatura(true)}
            className="flex justify-between items-center p-2 cursor-pointer"
          >
            <span className="flex items-center">Alterar plano</span>
            <MdNavigateNext size={20} />
          </div>
        </div>
      </div>

      <div>
        <p className="text-[16px] mb-2 font-thin">Detalhes da pagamento</p>
        <div className="flex flex-col bg-zinc-800 p-4 rounded mb-4">
          <div>
            <p className="text-[18px] mb-2 font-bold">Proximo pagamento</p>
            <p className="text-[16px] mb-2 font-thin">10 de junho de 2024</p>
            <div className="flex items-center space-x-2">
              <CiCreditCard1 className="w-5 h-5" />
              <span>•••• •••• •••• 3024</span>
            </div>
          </div>
          <div className="border-t border-gray-300 my-3"></div>
          <div className="flex justify-between items-center p-2 cursor-pointer">
            <span className="flex items-center">
              Gerenciar formas de pagamento
            </span>
            <MdNavigateNext size={20} />
          </div>
          <div className="border-t border-gray-300 my-3"></div>
          <div onClick={() => setViewPagamentos(true)} className="flex justify-between items-center p-2 cursor-pointer">
            <span className="flex items-center">Ver pagamentos</span>
            <MdNavigateNext size={20} />
          </div>
        </div>
      </div>

      <div>
        <button
          onClick={() => setViewExcluir(true)}
          type="button"
          className="bg-black border border-white px-4 py-2 rounded-md w-full flex items-center justify-center font-thin"
        >
          Excluir assinatura <FaRegTrashAlt className="ml-2" />
        </button>
      </div>
    </div>
  );
};

export default Assinatura;
