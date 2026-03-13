import { useState } from "react";
import AddCode from "./addCode";
import Buttons from "./buttons";
import { GiCancel } from "react-icons/gi";
import { BotaoVoltar } from "./botaoVoltar";

interface ConfirmCodeProps {
  onCancel: () => void;
}
export const ConfirmCode = ({ onCancel }: ConfirmCodeProps) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState("");

  const handleCodeComplete = (code: string) => {
    setCode(code);
    if (code === "123456") {
      setCodeError("");
    } else {
      setCodeError("Código inválido. Tente novamente.");
    }
  };

  const handleConfirm = () => {
    if (code === "123456") {
      setIsSuccess(true);
    } else {
      setCodeError("Código inválido. Tente novamente.");
    }
  };

  return (
    <div>
      <BotaoVoltar onClick={onCancel} />
      {!isSuccess ? (
        <>
          <div className="laptop:w-[536px] laptop:mr-[100px]">
            <p className="font-bold mb-3">Confirme seu email</p>
            <p className="mb-7 font-thin">
              Última etapa! Enviamos um código para <br />
              <span className="font-bold">teste@gmail.com</span>. <br />
              Informe-o abaixo para confirmar seu email.
            </p>
            <AddCode length={6} onComplete={handleCodeComplete} />
            {codeError && (
              <div className="bg-white rounded px-1 py-2 mt-3">
                <p className="text-red-500 text-sm flex items-center">
                  <GiCancel className="mr-1" /> {codeError}
                </p>
              </div>
            )}
            <Buttons children="Confirmar" onCancel={onCancel} onNext={handleConfirm} />
          </div>
          <div className="h-full mt-7 font-medium cursor-pointer">
            <p onClick={onCancel} className="font-medium text-[14px] underline">
              Enviar código novamente
            </p>
          </div>
        </>
      ) : (
        <>
          <div className="mb-10 laptop:w-[536px] laptop:mr-[100px]">
            <p className="font-semibold text-[20px] mb-3">
              Email confirmado com sucesso!
            </p>
            <p>Seu novo email foi cadastrado com sucesso.</p>
          </div>
          <button onClick={onCancel} className="bg-slate-50 text-black font-bold px-4 py-2 rounded-md w-full">
            Voltar para a segurança
          </button>
        </>
      )}
    </div>
  );
};
