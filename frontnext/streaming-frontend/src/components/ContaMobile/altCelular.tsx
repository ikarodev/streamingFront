import React, { useState } from "react";
import { GiCancel } from "react-icons/gi";
import InputMask from "react-input-mask";
import { BotaoVoltar } from "./botaoVoltar";
import Buttons from "./buttons";
import { ConfirmCode } from "./confirmCodeCel";

interface AltCelularProps {
  onCancel: () => void;
}

export const AltCelular = ({ onCancel }: AltCelularProps) => {
  const [altCelular, setAltCelular] = useState(false);
  const [celular, setCelular] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (celular.match(/^\(\d{2}\) \d{5}-\d{4}$/)) {
      setAltCelular(true);
      setError("");
    } else {
      setError("Por favor, insira um número de celular válido.");
    }
  };

  const handleNext = () => {
    const fakeEvent = { preventDefault: () => {} } as React.FormEvent<HTMLFormElement>;
    handleSubmit(fakeEvent);
  };

  return (
    <div className="laptop:w-[536px] laptop:mr-[100px]">
        {!altCelular ? (
          <>
          <BotaoVoltar onClick={onCancel} />
          <form onSubmit={handleSubmit}>
            <p className="font-bold mb-3">Altere o número de celular</p>
            <p className="mb-7 font-thin">
              A HANDSPlay usa seu número de celular para enviar mensagens por
              SMS, como as que auxiliam no acesso e recuperação da conta. A
              seguir, insira seu novo número, e aguarde o código de verificação.
            </p>
            <div className="mb-7 px-2">
              <div className="border border-white p-2 mb-2 rounded-md">
                <label htmlFor="celular" className="block font-thin">
                  Celular
                </label>
                <InputMask
                  mask="(99) 99999-9999"
                  value={celular}
                  onChange={(e) => setCelular(e.target.value)}
                  type="text"
                  id="celular"
                  placeholder="(11) 99999-9999"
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
          </form>
          </>
        ) : (
          <>
            <ConfirmCode onCancel={() => setAltCelular(false)} />
          </>
        )}
    </div>
  );
};
