import { BotaoVoltar } from "../ContaMobile/botaoVoltar";
import { useState } from "react";
import { StandardConfirm } from "./standard";

interface ConfirmarPlanoProps {
  onCancel: () => void;
  onConfirm: (newPlan: string) => void;
}

const ConfirmarPlanoStandard = ({ onCancel, onConfirm }: ConfirmarPlanoProps) => {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleConfirm = () => {
    setIsSuccess(true);
    onConfirm("standard");
  };

  return (
    <div className="laptop:w-[536px] laptop:mr-[100px]">
      {!isSuccess ? (
        <div>
          <h1 className="text-[30px] mb-10 laptop:text-[40px]">Assinatura</h1>
          <BotaoVoltar onClick={onCancel} />

          <div className="mb-5">
            <p className="text-[20px] mb-2 font-bold">
              Confirme a alteração do seu plano
            </p>
            <p className="text-[16px] font-thin">
              Tem certeza que quer trocar seu plano atual pelo premium?
            </p>
          </div>

          <StandardConfirm
            onCancel={onCancel}
            onNext={handleConfirm}
          />
        </div>
      ) : (
        <div>
          <BotaoVoltar onClick={onCancel} />
          <h1 className="text-[20px] mb-3 laptop:text-[40px]">
            Troca de plano realizada com sucesso!
          </h1>

          <p className=" mb-7 font-thin">
            Parabéns pela troca do seu plano. Comece a assistir seus filmes e
            séries agora mesmo. Clique no botão abaixo e divirta-se =)
          </p>

          <button
            onClick={onCancel}
            className="bg-black text-white border border-white font-thin px-4 py-2 rounded-md w-full"
          >
            Voltar para a segurança
          </button>
        </div>
      )}
    </div>
  );
};

export default ConfirmarPlanoStandard;
