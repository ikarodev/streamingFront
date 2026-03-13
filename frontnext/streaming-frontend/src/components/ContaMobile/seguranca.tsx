import { useState } from "react";
import { CiLock, CiMail } from "react-icons/ci";
import { FiSmartphone } from "react-icons/fi";
import { MdNavigateNext } from "react-icons/md";
import { BotaoVoltar } from "./botaoVoltar";
import { AltEmail } from "./altEmail";
import { AltCelular } from "./altCelular";
import { ConfirmCode } from "./confirmCodeCel";
import { AltSenha } from "./altSenha";

export function Seguranca() {
  const [viewAltSenha, setViewAltSenha] = useState(false);
  const [viewAltEmail, setViewAltEmail] = useState(false);
  const [viewAltCelular, setViewAltCelular] = useState(false);

  if (viewAltSenha) {
    return <AltSenha onCancel={() => setViewAltSenha(false)}/>;
  }

  if (viewAltEmail) {
    return <AltEmail onCancel={() => setViewAltEmail(false)}/>;
  }

  if (viewAltCelular) {
    return <AltCelular onCancel={() => setViewAltCelular(false)}/>;
  }

  return (
    <div className="laptop:w-[536px] laptop:mr-[100px]">
      <h1 className="text-[30px] mb-10 laptop:text-[40px]">Segurança</h1>

        <div className="flex flex-col justify-between">
          <p className="text-[16px] mb-2 font-thin">Detalhes da conta</p>
          <div
            id="menu"
            className="flex flex-col bg-zinc-800 p-2 rounded-md mb-4"
          >
            <div
              onClick={() => setViewAltSenha(true)}
              className="flex justify-between items-center p-2 cursor-pointer"
            >
              <span className="flex items-center">
                <CiLock size={24} className="mr-2" />
                Alterar senha
              </span>
              <MdNavigateNext size={20} />
            </div>
            <div className="border-t border-gray-300 my-2"></div>
            <div
              onClick={() => setViewAltEmail(true)}
              className="flex justify-between items-center p-2 cursor-pointer"
            >
              <div className="flex items-center">
                <CiMail size={24} className="mr-2" />
                <div>
                  <span className="flex justify-between">Alterar email</span>
                  <span className="font-thin text-[12px]">teste@teste.com</span>
                </div>
              </div>
              <MdNavigateNext size={20} />
            </div>
            <div className="border-t border-gray-300 my-2"></div>
            <div
              onClick={() => setViewAltCelular(true)}
              className="flex justify-between items-center p-2 cursor-pointer"
            >
              <div className="flex items-center">
                <FiSmartphone size={24} className="mr-2" />
                <div>
                  <span className="flex justify-between">Alterar celular</span>
                  <span className="font-thin text-[12px]">(11) 99999-9999</span>
                </div>
              </div>
              <MdNavigateNext size={20} />
            </div>
          </div>
        </div>

    </div>
  );
}
