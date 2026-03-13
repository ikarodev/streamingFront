"use client";
import { GiCancel } from "react-icons/gi";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import AddCode from "../ContaMobile/addCode";
import Buttons from "../ContaMobile/buttons";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface ConfirmCodeProps {
  resetOption: "email" | "text";
  contactInfo: string;
}

const ConfirmCode = ({ resetOption, contactInfo }: ConfirmCodeProps) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState("");
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordResetSuccess, setPasswordResetSuccess] = useState(false);

  const router = useRouter();

  const handleCodeComplete = (code: string) => {
    setCode(code);
    if (code === "123456") {
      setCodeError("");
      setShowResetPassword(true);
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

  const handleBack = () => {
    router.push("/login");
  };

  const handleResetPassword = () => {
    if (!newPassword || !confirmPassword) {
      setPasswordError("Os campos de senha não podem estar vazios.");
    } else if (newPassword !== confirmPassword) {
      setPasswordError("As senhas não coincidem. Tente novamente.");
    } else {
      setPasswordError("");
      setPasswordResetSuccess(true);
    }
  };

  return (
    <div className="flex items-center justify-center bg-cover bg-center p-4 sm:p-6 lg:p-12">
      <div className="bg-[rgba(0,0,0,0.6)] p-5 sm:p-8 lg:p-12 rounded-lg w-full max-w-lg text-white">
        {passwordResetSuccess ? (
          <div className="text-center">
            <p className="font-bold mb-3 text-xl sm:text-2xl">Nova senha criada com sucesso!</p>
            <p className="mb-7 font-thin text-sm sm:text-base">
              Sua senha foi atualizada com sucesso, agora sempre que for entrar em um novo dispositivo, use sua nova senha.
            </p>
            <Buttons
              children="Ir para página de login"
              onCancel={() => router.push("/login/recuperar-senha")}
              onNext={handleBack}
            />
          </div>
        ) : showResetPassword ? (
          <div>
            <p className="font-bold mb-3 text-xl sm:text-2xl">Cadastre a nova senha</p>
            <p className="mb-7 font-thin text-sm sm:text-base">
              Proteja sua conta com uma senha exclusiva de pelo menos seis caracteres.
            </p>
            <div className="mb-4 border border-white p-4 rounded relative">
              <label className="block mb-1 text-xs sm:text-sm">Nova senha</label>
              <input
                type={showPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded bg-transparent focus:border-none focus:ring-0 focus:outline-none text-white"
                placeholder="********"
              />
              <div
                className="absolute inset-y-0 right-4 flex items-center cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <AiFillEyeInvisible className="text-white" />
                ) : (
                  <AiFillEye className="text-white" />
                )}
              </div>
            </div>
            <div className="border border-white p-4 rounded relative">
              <label className="block mb-1 text-xs sm:text-sm">Confirme a nova senha</label>
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded bg-transparent focus:border-none focus:ring-0 focus:outline-none text-white"
                placeholder="********"
              />
              <div
                className="absolute inset-y-0 right-4 flex items-center cursor-pointer"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <AiFillEyeInvisible className="text-white" />
                ) : (
                  <AiFillEye className="text-white" />
                )}
              </div>
            </div>
            {passwordError && <p className="text-red-500 mb-4">{passwordError}</p>}
            <div className="flex flex-col space-y-3 mt-5">
              <Buttons
                children="Cadastrar nova senha"
                onCancel={handleBack}
                onNext={handleResetPassword}
              />
            </div>
          </div>
        ) : (
          <div>
            <p className="font-bold mb-3 text-lg sm:text-xl">Confirme seu {resetOption === "email" ? "email" : "telefone"}</p>
            <p className="mb-7 font-thin text-sm sm:text-base">
              Última etapa! Enviamos um código para <br />
              <span className="font-bold">{contactInfo}</span>. <br />
              Informe-o abaixo para confirmar seu {resetOption === "email" ? "email" : "telefone"}.
            </p>
            <AddCode length={6} onComplete={handleCodeComplete} />
            {codeError && (
              <div className="bg-white rounded px-1 py-2 mt-3">
                <p className="text-red-500 text-sm flex items-center">
                  <GiCancel className="mr-1" /> {codeError}
                </p>
              </div>
            )}
            <Buttons
              children="Confirmar"
              onCancel={handleBack}
              onNext={handleConfirm}
            />
          </div>
        )}
        {!showResetPassword && !passwordResetSuccess && (
          <div className="h-full mt-7 font-medium cursor-pointer">
            <p className="font-medium text-[14px] underline">
              Enviar código novamente
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConfirmCode;
