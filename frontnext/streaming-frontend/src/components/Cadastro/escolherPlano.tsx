'use client';
import { FaCheck } from "react-icons/fa6";
import { GoDotFill } from "react-icons/go";
import { useState } from "react";
import Sucesso from "./sucesso";
import Negado from "./negado";

const Planos = () => {
  const [success, setSuccess] = useState(false);
  const [negado, setNegado] = useState(false);

  if (success) {
    return <Sucesso />;
  }

  if (negado) {
    return <Negado />;
  }

  const handleSelectPlan = () => {
    setSuccess(true);
  };

  const handleNegado = () => {
    setNegado(true);
  };

  return (
    <div className="relative z-10 p-8 rounded-lg text-white text-center max-w-4xl w-full">
      <div className="flex items-center justify-center mb-10">
        <img src="/arrow.png" alt="arrow" />
      </div>
      <div>
        <h1 className="text-white text-4xl font-bold mb-10">Selecionar o seu plano</h1>
        <div className="lg:flex mobile:block lg:flex-row mb-4 mobile:justify-center lg:justify-between">
          <div className="flex items-center w-56 text-left">
            <FaCheck size={40} color="yellow" className="mr-4" />
            <p>Sem compromisso, cancele quando quiser.</p>
          </div>

          <div className="flex items-center w-56 text-left">
            <FaCheck size={40} color="yellow" className="mr-4" />
            <p>Entretenimento sem fim, por um preço baixo.</p>
          </div>

          <div className="flex items-center w-72 text-left">
            <FaCheck size={40} color="yellow" className="mr-4" />
            <p>Divirta-se com a Handsplay, em qualquer tipo de aparelho.</p>
          </div>
        </div>

        <div className="lg:flex mobile:block gap-10 justify-center">
          {/* Plano Standard */}
          <div className="border border-white p-3 rounded mt-4 max-w-[348px]">
            <div className="max-w-[309px]">
              <p className="font-bold">Plano Standard</p>
              <p className="text-[14px] mb-2 font-thin mt-3">
                Neste plano você tem os seguintes benefícios:
              </p>
            </div>

            <div>
              <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
                <GoDotFill className="mr-1" /> Assista seus vídeos em Full HD (1080)
              </p>
              <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
                <GoDotFill className="mr-1" /> Sem anúncios
              </p>
              <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
                <GoDotFill className="mr-1" /> Assista em até 2 aparelhos simultaneamente
              </p>
              <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
                <GoDotFill className="mr-1" /> Assista em celulares, tablets e computadores
              </p>

              <p className="text-[20px] font-bold mt-10">R$ 39,00/mês</p>

              <button
                onClick={handleSelectPlan} 
                className="bg-white text-black border border-white px-4 py-2 mt-5 rounded-md w-full flex items-center justify-center font-bold"
              >
                Selecionar
              </button>
            </div>
          </div>

          {/* Plano Premium */}
          <div className="border border-white p-3 rounded mt-4 max-w-[348px]">
            <div className="max-w-[309px]">
              <p className="font-bold">Plano Premium</p>
              <p className="text-[14px] mb-2 font-thin mt-3">
                Neste plano você tem os seguintes benefícios:
              </p>
            </div>

            <div>
              <p className="text-[14px] mb-2 font-thin flex items-center text-left mr-1">
                <GoDotFill className="mr-1" /> Assista seus vídeos em Ultra HD (4k), HDR e Áudio espacial
              </p>
              <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
                <GoDotFill className="mr-1" /> Sem anúncios
              </p>
              <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
                <GoDotFill className="mr-1" /> Assista em até 6 aparelhos simultaneamente
              </p>
              <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
                <GoDotFill className="mr-1" /> Assista em celulares, tablets e computadores
              </p>

              <p className="text-[20px] font-bold mt-5">R$ 55,90/mês</p>

              <button
                onClick={handleNegado}
                className="bg-white text-black border border-white px-4 py-2 mt-5 rounded-md w-full flex items-center justify-center font-bold"
              >
                Selecionar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Planos;
