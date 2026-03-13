import { useState } from "react";
import { BotaoVoltar } from "./botaoVoltar";
import Buttons from "./buttons";
import { ConfirmCode as ConfirmCodeEmail } from "./confirmCodeEmail";
import { ConfirmCode as ConfirmCodeCel } from "./confirmCodeCel";

interface ForgotPasswordProps {
  onCancel: () => void;
}

export const ForgotPassword = ({ onCancel }: ForgotPasswordProps) => {
  const [resetOption, setResetOption] = useState("email");
  const [showEmailCode, setShowEmailCode] = useState(false);
  const [showCellCode, setShowCellCode] = useState(false);

  if (showEmailCode) {
    return <ConfirmCodeEmail onCancel={onCancel} />;
  }

  if (showCellCode) {
    return <ConfirmCodeCel onCancel={onCancel} />;
  }

  return (
    <div className="px-2 overflow-y-auto laptop:w-[536px] laptop:mr-[100px]">
      <BotaoVoltar onClick={onCancel} />
      <h1 className="text-[20px] font-semibold mb-3">Segurança</h1>
      <p className="font-bold mb-3">Esqueci minha senha</p>
      <p className="mb-7 font-thin">
        De que forma você quer redefinir sua senha?
      </p>
      <div className="flex justify-between gap-4 mb-7">
        <div className="border border-white flex items-center rounded px-4 py-3 w-full h-[68px]">
          <label className="font-thin mb-2 flex items-center">
            <input
              type="radio"
              name="reset-option"
              value="email"
              checked={resetOption === "email"}
              onChange={() => setResetOption("email")}
              className="mr-3"
            />
            Email
          </label>
        </div>
        <div className="border border-white rounded flex items-center px-4 py-2 w-full h-[68px]">
          <label className="font-thin flex items-center">
            <input
              type="radio"
              name="reset-option"
              value="text"
              checked={resetOption === "text"}
              onChange={() => setResetOption("text")}
              className="mr-3"
            />
            Mensagem de texto
          </label>
        </div>
      </div>
      {resetOption === "email" ? (
        <div>
          <p className="mb-7 font-thin">
            Enviaremos para o e-mail teste@gmail.com as instruções de como
            redefinir sua senha.
          </p>
          <Buttons
            onCancel={onCancel}
            onNext={() => setShowEmailCode(true)}
            children="Continuar por email"
          />
        </div>
      ) : (
        <div>
          <p className="mb-7 font-thin">
            Enviaremos uma mensagem de texto para o número (11) 91234-5678 as
            instruções de como redefinir sua senha.
          </p>
          <Buttons
            onCancel={onCancel}
            onNext={() => setShowCellCode(true)}
            children="Continuar por mensagem"
          />
        </div>
      )}
    </div>
  );
};
