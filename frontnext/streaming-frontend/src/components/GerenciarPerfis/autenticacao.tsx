import { useState } from "react";
import { ForgotPassword } from "../ContaMobile/esqueciSenha";
import { BotaoVoltar } from "../ContaMobile/botaoVoltar";
import Perfis from "./perfis";


const Autenticacao = () => {
  const [password, setPassword] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const predefinedPassword = "123456";

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (password === predefinedPassword) {
      setIsAuthenticated(true);
    } else {
      alert("Senha incorreta. Tente novamente.");
    }
  };

  if (isAuthenticated) {
    return <Perfis onCancel={() => setIsAuthenticated(false)}/>;
  }

  if (showForgotPassword) {
    return <ForgotPassword onCancel={() => setShowForgotPassword(false)} />;
  }

  return (
    <div className="laptop:w-[536px] laptop:mr-[100px]  flex items-center justify-center h-full w-full bg-black">
      <div className="p-2">
        <h2 className="text-[30px] font-semibold mb-10">Gerenciar perfis</h2>
        <p className="mb-4 font-thin">
          Digite a sua senha para editar a classificação etária dos perfis
          cadastrados na sua conta:
        </p>
        <form onSubmit={handleSubmit}>
          <div className="border border-white px-4 py-3 mb-2 rounded-md">
            <label htmlFor="password" className="block font-thin">
              Senha
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={handlePasswordChange}
              className="w-full rounded border-none bg-transparent font-thin focus:border-none focus:ring-0 focus:outline-none"
              placeholder="********"
            />
          </div>
          <div className="mb-4">
            <p
              onClick={() => setShowForgotPassword(true)}
              className="text-sm underline cursor-pointer"
            >
              Esqueceu sua senha?
            </p>
          </div>
          <button
            type="submit"
            className="mobile:w-full laptop:w-20 text-[14px] bg-white text-black font-bold py-2 rounded-md"
          >
            Avançar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Autenticacao;
