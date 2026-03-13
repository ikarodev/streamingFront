import { useState } from "react";
import { BotaoVoltar } from "../ContaMobile/botaoVoltar";
import Buttons from "../ContaMobile/buttons";
import { ForgotPassword } from "../ContaMobile/esqueciSenha";
import { GiCancel } from "react-icons/gi";
import Link from "next/link";

interface ExcluirProps {
  onCancel: () => void;
}

const Excluir = ({ onCancel }: ExcluirProps) => {
  const [isDeleted, setIsDeleted] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [errors, setErrors] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.values(validationErrors).every((error) => error === "3")) {
      setIsDeleted(true);
    } else {
      setErrors(validationErrors);
    }
  };

  const validateForm = () => {
    const errors = {
      currentPassword: "",
      newPassword: "",
    };

    if (!currentPassword) {
      errors.currentPassword = "Senha incorreta.";
    } else if (currentPassword !== "senhaCorreta") {
      errors.currentPassword = "Senha incorreta.";
    }

    return errors;
  };

  if (showForgotPassword) {
    return <ForgotPassword onCancel={() => setShowForgotPassword(false)} />;
  }

  const handleNext = () => {
    const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
    handleSubmit(fakeEvent);
  };

  return (
    <div className="laptop:w-[536px] laptop:mr-[100px]">
      <h1 className="text-[30px] mb-10 laptop:text-[40px]">Assinatura</h1>
      <BotaoVoltar onClick={onCancel} />

      {!isDeleted ? (
        <div>
          <div className="mb-10">
            <p className="text-[20px] mb-2 font-bold">Excluir assinatura</p>
            <p className="text-[16px] font-thin">
              Tem certeza que deseja excluir sua conta e cancelar a sua
              assinatura?
            </p>
          </div>

          <Buttons
            children="Avançar"
            onNext={() => setIsDeleted(true)}
            onCancel={onCancel}
          />
        </div>
      ) : (
        <div className="laptop:w-[536px] laptop:mr-[100px]">
          <div className="mb-5">
            <p className="text-[20px] mb-2 font-bold">Excluir assinatura</p>
            <p className="text-[16px] font-thin">
              Digite a sua senha no campo abaixo para continuar.
            </p>
          </div>

          <div
            className={`w-full border rounded px-3 py-2 bg-transparent font-thin mb-1 ${
              errors.currentPassword ? "border-red-500" : ""
            }`}
          >
            <label htmlFor="currentPassword">Senha</label>
            <input
              type="password"
              id="currentPassword"
              placeholder="**************"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className={`w-full border-none rounded bg-transparent font-thin mb-1 mt-2 focus:border-none focus:ring-0 focus:outline-none`}
            />
          </div>
          {errors.currentPassword && (
            <p className="text-red-500 text-sm flex items-center">
              <GiCancel className="mr-1" />
              {errors.currentPassword}
            </p>
          )}
          <p
            onClick={() => setShowForgotPassword(true)}
            className="font-thin w-[200px] text-[14px] underline cursor-pointer mb-10"
          >
            Esqueceu a senha?
          </p>

          <Link href="/seguranca/contaexcluida">
            <a className="hidden"></a>
            <Buttons
              children="Avançar"
              onNext={handleNext}
              onCancel={onCancel}
            />
          </Link>
        </div>
      )}
    </div>
  );
};

export default Excluir;
