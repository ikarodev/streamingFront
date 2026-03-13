import { useState } from "react";
import InputMask from "react-input-mask";
import Buttons from "../ContaMobile/buttons";
import ConfirmCode from "./confimeCode";

interface ForgotPasswordProps {
  onCancel: () => void;
}

export const ForgotPassword = ({ onCancel }: ForgotPasswordProps) => {
  const [resetOption, setResetOption] = useState("email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [showEmailCode, setShowEmailCode] = useState(false);
  const [showCellCode, setShowCellCode] = useState(false);
  const [error, setError] = useState("");

  const handleNext = () => {
    if (resetOption === "email") {
      if (!email) {
        setError("Por favor, insira um email válido.");
        return;
      } else if (!validateEmail(email)) {
        setError("Por favor, insira um email válido.");
        return;
      }
      setShowEmailCode(true);
    } else if (resetOption === "text") {
      if (!phone || phone.includes("_")) {
        setError("Por favor, insira um número de telefone válido.");
        return;
      }
      setShowCellCode(true);
    }
  };

  const validateEmail = (email: string) => {
    // Regex simples para validar e-mail
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  };

  if (showEmailCode) {
    return <ConfirmCode resetOption="email" contactInfo={email} />;
  } else if (showCellCode) {
    return <ConfirmCode resetOption="text" contactInfo={phone} />;
  }

  return (
    <div className="flex items-center justify-center bg-cover bg-center">
      <div className="lg:p-12 p-5 bg-[rgba(0,0,0,0.6)] laptop:w-[440px] rounded">
        <p className="font-bold mb-3 text-3xl text-white">Esqueci a senha</p>
        <p className="mb-7 font-thin text-white">
          De que forma você quer redefinir sua senha?
        </p>
        <div className="flex justify-between gap-4 mb-7">
          <div className="border border-white flex items-center rounded px-4 py-3 w-full h-[68px]">
            <label className="font-thin mb-2 flex items-center text-white">
              <input
                type="radio"
                name="reset-option"
                value="email"
                checked={resetOption === "email"}
                onChange={() => {
                  setResetOption("email");
                  setError("");
                }}
                className="mr-3"
              />
              Email
            </label>
          </div>
          <div className="border border-white rounded flex items-center px-4 py-2 w-full h-[68px]">
            <label className="font-thin flex items-center text-white">
              <input
                type="radio"
                name="reset-option"
                value="text"
                checked={resetOption === "text"}
                onChange={() => {
                  setResetOption("text");
                  setError("");
                }}
                className="mr-3"
              />
              Mensagem de texto
            </label>
          </div>
        </div>
        {resetOption === "email" ? (
          <div className="mb-7">
            <label className="block text-white mb-2">Insira seu email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              className="w-full p-2 rounded text-black"
              placeholder="Digite seu email"
            />
          </div>
        ) : (
          <div className="mb-7">
            <label className="block text-white mb-2">Insira seu telefone</label>
            <InputMask
              mask="(99) 99999-9999"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setError("");
              }}
              className="w-full p-2 rounded text-black"
              placeholder="Digite seu telefone"
            />
          </div>
        )}
        {error && <p className="text-red-500 mb-7">{error}</p>}
        <Buttons onCancel={onCancel} onNext={handleNext}>
          {resetOption === "email" ? "Continuar por email" : "Continuar por mensagem"}
        </Buttons>
      </div>
    </div>
  );
};
