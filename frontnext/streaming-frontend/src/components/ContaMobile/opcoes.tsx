import { useState } from "react";
import { CiCreditCard1 } from "react-icons/ci";
import { RiSecurePaymentLine } from "react-icons/ri";
import { IoMdHappy } from "react-icons/io";
import { Seguranca } from './seguranca'; 
import { BotaoVoltar } from "./botaoVoltar";
import Assinatura from "../AssinaturaMobile/assinatura";
import Autenticacao from "../GerenciarPerfis/autenticacao";
import { useRouter } from "next/navigation";

export function Opcoes() {
  const [activeOption, setActiveOption] = useState<string | null>(null);
  const router = useRouter();

  const handleOptionClick = (option: string) => {
    setActiveOption(option);
  };

  const returnToHome = () => {
    router.push('/');
  };

  return (
    <div className="laptop:flex laptop:justify-between laptop:mb-20">
      <div className='flex justify-between overflow-auto mb-12
      laptop:block laptop:w-[200px] laptop:overflow-hidden laptop:mb-0'
      >
      <div className="max-w-[100px] lg:block tablet:hidden mobile:hidden">
        <BotaoVoltar onClick={returnToHome}/>
      </div>
        <a
          href="#"
          onClick={() => handleOptionClick('assinatura')}
          className={`flex items-center mr-4 p-2 rounded ${activeOption === 'assinatura' ? 'bg-zinc-800' : ''}`}
        >
          <CiCreditCard1 size={20} className='mr-1' />
          Assinatura
        </a>

        <a
          href="#"
          onClick={() => handleOptionClick('seguranca')}
          className={`flex items-center mr-4 p-2 rounded ${activeOption === 'seguranca' ? 'bg-zinc-800' : ''}`}
        >
          <RiSecurePaymentLine size={20} className='mr-1' />
          Segurança
        </a>

        <a
          href="#"
          onClick={() => handleOptionClick('gerenciar-perfis')}
          className={`flex items-center mr-4 p-2 rounded min-w-[180px] ${activeOption === 'gerenciar-perfis' ? 'bg-zinc-800' : ''}`}
        >
          <IoMdHappy size={20} className='mr-1' />
          Gerenciar perfis
        </a>
      </div>

      <div>
        {activeOption === 'seguranca' && <Seguranca />}
        {activeOption === 'assinatura' && <Assinatura />}
        {activeOption === 'gerenciar-perfis' && <Autenticacao/>}
      </div>
    </div>
  );
}
