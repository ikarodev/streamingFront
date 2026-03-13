import { GoDotFill } from "react-icons/go";
import Buttons from "../ContaMobile/buttons";

interface PremiumProps {
  onUpgrade: () => void;
  isCurrent: boolean;
}

interface PremiumConfirmProps {
  onNext: () => void;
  onCancel: () => void;
}

export function Premium({ onUpgrade, isCurrent }: PremiumProps) {
  return (
    <div className="border border-white p-3 rounded mt-4">
      <div className="max-w-[233px]">
        <p className="font-bold">Plano Premium</p>
        <p className="text-[14px] mb-2 font-thin mt-3">
          Neste plano você tem os seguintes benefícios:
        </p>
      </div>

      <div>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Assista seus videos em Ultra HD (4k), HDR e Áudio espacial
        </p>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Sem anúncios
        </p>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Assista em até 6 aparelhos simultaneamente
        </p>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Assista em celulares, tablets e
          computadores
        </p>

        <p className="text-[20px] font-bold mt-5">R$ 55,90/mês</p>

        <button
          onClick={isCurrent ? undefined : onUpgrade}
          type="button"
          disabled={isCurrent}
          className={`${
            isCurrent ? "bg-black text-white" : "bg-white text-black"
          } border border-white px-4 py-2 mt-5 rounded-md w-full flex items-center justify-center ${
            isCurrent ? "font-thin cursor-not-allowed" : "font-bold"
          }`}
        >
          {isCurrent ? "Plano atual" : "Upgrade de plano"}
        </button>
      </div>
    </div>
  );
}

export function PremiumConfirm({ onNext, onCancel }: PremiumConfirmProps) {
  return (
    <div className="border border-white p-3 rounded mt-4">
      <div className="max-w-[233px]">
        <p className="font-bold">Plano Premium</p>
        <p className="text-[14px] mb-2 font-thin mt-3">
          Neste plano você tem os seguintes benefícios:
        </p>
      </div>

      <div>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Assista seus videos em Ultra HD (4k), HDR e Áudio espacial
        </p>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Sem anúncios
        </p>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Assista em até 6 aparelhos simultaneamente
        </p>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Assista em celulares, tablets e
          computadores
        </p>

        <p className="text-[20px] font-bold mt-5 mb-5">R$ 55,90/mês</p>

        <Buttons
          children="Realizar troca de plano"
          onCancel={onCancel}
          onNext={onNext}
        />
      </div>
    </div>
  );
}
