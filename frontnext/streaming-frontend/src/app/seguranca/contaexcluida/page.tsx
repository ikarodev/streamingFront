import Footer from "@/components/Footer";
import Link from "next/link";

const ContaExcluida = () => {
  return (
    <main className="mobile:h-full min-h-screen mobile:justify-center">
      <div className="flex flex-col min-h-screen mobile:items-center mobile:mx-auto mobile:p-3 laptop:flex-1 laptop:max-w-[900px] laptop:w-full laptop:mx-auto laptop:justify-center laptop:h-full">
        <div className="flex flex-col mobile:justify-center flex-1 h-full text-white laptop:mb-40">
          <div className="flex mobile:justify-start laptop:justify-center laptop:mb-24">
            <img src={"/logo.png"} alt="Logo" className="h-[80px] w-[130px]" />
          </div>
          <div className="flex flex-col max-w-[532px] items-start laptop:mx-auto">
            <p className="text-[20px] font-bold mb-2 ">
              Lamentamos sua partida!
            </p>
            <p className="text-[16px] font-thin mb-2 ">
              Sentimos muito que você decidiu cancelar sua assinatura do nosso
              serviço de streaming.
            </p>
            <p className="text-[16px] font-thin mb-2 ">
              Esperamos que você tenha aproveitado ao máximo o acesso a milhares
              de filmes, séries e programas de TV.
            </p>
            <p className="text-[16px] font-thin mb-10 ">
              Se você reconsiderar sua decisão, ficaremos felizes em tê-lo de
              volta a qualquer momento.
            </p>
          </div>
          <Link href="/seguranca" className="w-full max-w-[532px] justify-center">
            <button className="bg-slate-50 text-black font-medium px-4 py-2 rounded w-full">
              Voltar para o inicio
            </button>
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  );
};

export default ContaExcluida;
