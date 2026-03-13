import { GoDotFill } from "react-icons/go";
import Buttons from "../ContaMobile/buttons";

interface StandardProps {
  onUpgrade: () => void;
  isCurrent: boolean;
}

interface StandardConfirmProps {
  onNext: () => void;
  onCancel: () => void;
}

export function Standard({ onUpgrade, isCurrent }: StandardProps) {
  return (
    <div className="border border-white p-3 rounded mt-4">
      <div className="max-w-[233px]">
        <p className="font-bold">Plano Standard</p>
        <p className="text-[14px] mb-2 font-thin mt-3">
          Neste plano você tem os seguintes benefícios:
        </p>
      </div>

      <div>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Assista seus videos em Full HD (1080)
        </p>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Sem anúncios
        </p>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Assista em até 2 aparelhos
          simultaneamente
        </p>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Assista em celulares, tablets e
          computadores
        </p>

        <p className="text-[20px] font-bold mt-5">R$ 39,00/mês</p>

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

export function StandardConfirm({ onNext, onCancel }: StandardConfirmProps) {
  return (
    <div className="border border-white p-3 rounded mt-4">
      <div className="max-w-[233px]">
        <p className="font-bold">Plano Standard</p>
        <p className="text-[14px] mb-2 font-thin mt-3">
          Neste plano você tem os seguintes benefícios:
        </p>
      </div>

      <div>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Assista seus videos em Full HD (1080)
        </p>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Sem anúncios
        </p>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Assista em até 2 aparelhos
          simultaneamente
        </p>
        <p className="text-[14px] mb-2 font-thin flex items-center mr-1">
          <GoDotFill className="mr-1" /> Assista em celulares, tablets e
          computadores
        </p>

        <p className="text-[20px] font-bold mt-5 mb-5">R$ 39,00/mês</p>

        <Buttons
          children="Realizar troca de plano"
          onCancel={onCancel}
          onNext={onNext}
        />
      </div>
    </div>
  );
}