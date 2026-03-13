import { useState } from "react";
import { GiCancel } from "react-icons/gi";
import { BotaoVoltar } from "./botaoVoltar";
import Buttons from "./buttons";
import { ConfirmCode } from "./confirmCodeEmail";

interface AltEmailProps {
  onCancel: () => void;
}

export const AltEmail = ({ onCancel }: AltEmailProps) => {
  const [altCelular, setAltCelular] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setAltCelular(true);
      setError("");
    } else {
      setError("Por favor, insira um email válido.");
    }
  };

  const handleNext = () => {
    const fakeEvent = { preventDefault: () => {} } as React.FormEvent<HTMLFormElement>;
    handleSubmit(fakeEvent);
  };

  return (
    <div className="laptop:w-[536px] laptop:mr-[100px]">
      <form onSubmit={handleSubmit}>
        {!altCelular ? (
          <>
            <BotaoVoltar onClick={onCancel} />
            <p className="font-bold mb-3">Altere o email</p>
            <p className="mb-7 font-thin">
              A HANDSPlay usa seu email para enviar mensagens, como as que auxiliam no acesso e recuperação da conta, e mensagens de novos filmes e séries. 
              A seguir, insira seu novo email, e aguarde o código
              de verificação.
            </p>
            <div className="mb-7 px-2">
              <div className="border border-white p-2 mb-2 rounded-md">
                <label htmlFor="email" className="block font-thin">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="teste@gmail.com"
                  required
                  className={`w-full border-none bg-transparent font-thin focus:border-none focus:ring-0 focus:outline-none ${
                    error ? "border-red-500" : ""
                  }`}
                />
              </div>
              {error && (
                <p className="text-red-500 text-sm flex items-center">
                  <GiCancel className="mr-2" />
                  {error}
                </p>
              )}
            </div>
            <div className="px-2">
              <Buttons children="Proximo" onCancel={onCancel} onNext={handleNext} />
            </div>
          </>
        ) : (
          <>
            <ConfirmCode onCancel={() => setAltCelular(false)} />
          </>
        )}
      </form>
    </div>
  );
};
