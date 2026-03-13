import { useState } from "react";
import { BotaoVoltar } from "./botaoVoltar";
import Buttons from "./buttons";
import { GiCancel } from "react-icons/gi";
import { ForgotPassword } from "./esqueciSenha";

interface AltSenhaProps {
  onCancel: () => void;
}

export const AltSenha = ({ onCancel }: AltSenhaProps) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.values(validationErrors).every((error) => error === "")) {
      setIsSuccess(true);
    } else {
      setErrors(validationErrors);
    }
  };

  const validateForm = () => {
    const errors = {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    };

    if (!currentPassword) {
      errors.currentPassword = "Senha atual é obrigatória.";
    }

    if (!newPassword) {
      errors.newPassword = "Nova senha é obrigatória.";
    } else if (newPassword.length < 6) {
      errors.newPassword = "A nova senha deve ter pelo menos 6 caracteres.";
    }

    if (!confirmPassword) {
      errors.confirmPassword = "Informe a nova senha e deve ser igual à sua nova senha.";
    } else if (confirmPassword !== newPassword) {
      errors.confirmPassword = "As senhas não coincidem.";
    }

    return errors;
  };

  const handleNext = () => {
    const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
    handleSubmit(fakeEvent);
  };

  if (showForgotPassword) {
    return <ForgotPassword onCancel={() => setShowForgotPassword(false)} />;
  }

  return (
    <div className="px-2 overflow-y-auto laptop:w-[536px] laptop:mr-[100px]">
      <BotaoVoltar onClick={onCancel} />
      <form onSubmit={handleSubmit}>
        {!isSuccess ? (
          <>
            <h1 className="text-[20px] font-semibold mb-3">Alterar senha</h1>
            <p className="mb-7 font-thin">
              Proteja sua conta com uma senha exclusiva de pelo menos seis caracteres
            </p>
            <div className="mb-7">
              <input
                type="password"
                id="currentPassword"
                placeholder="Senha atual"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className={`w-full border rounded px-3 py-4 bg-transparent font-thin mb-1 ${errors.newPassword ? 'border-red-500' : ''}`}
                />
              {errors.currentPassword && <p className="text-red-500 text-sm flex items-center"><GiCancel className="mr-1"/>{errors.currentPassword}</p>}
              <p onClick={() => setShowForgotPassword(true)} className="font-thin text-[14px] underline cursor-pointer">
              Esqueceu a senha?
              </p>
            </div>
            <div>
              <div className="mb-5">
                <input
                  type="password"
                  id="newPassword"
                  placeholder="Nova senha"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className={`w-full border rounded px-3 py-4 bg-transparent font-thin mb-1 ${errors.newPassword ? 'border-red-500' : ''}`}
                />
              {errors.newPassword && <p className="text-red-500 text-sm flex items-center"><GiCancel className="mr-1"/>{errors.newPassword}</p>}
              </div>
              <div className="mb-5">
                <input
                  type="password"
                  id="confirmPassword"
                  placeholder="Confirme a nova senha"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`w-full border rounded px-3 py-4 bg-transparent font-thin mb-1 ${errors.newPassword ? 'border-red-500' : ''}`}
                />
              {errors.confirmPassword && <p className="text-red-500 text-sm flex items-center"><GiCancel className="mr-1"/>{errors.confirmPassword}</p>}
              </div>
            </div>
            <div className="mb-3">
              <Buttons children="Salvar nova senha" onCancel={onCancel} onNext={handleNext} />
            </div>
          </>
        ) : (
          <>
            <p className="font-semibold text-[20px]">Nova senha criada com sucesso!</p>
            <p className="mb-10 font-thin">
              Sua senha foi atualizada com sucesso, agora
              sempre que for entrar em um novo dispositivo,
              use sua nova senha.
            </p>
            <button onClick={onCancel} className="bg-slate-50 text-black font-bold px-4 py-2 rounded-md w-full">
              Voltar para a segurança
            </button>
          </>
        )}
      </form>
    </div>
  );
};
