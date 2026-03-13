import Link from "next/link";
import { FaArrowCircleRight } from "react-icons/fa";

export default function NotFound() {
  return (
    <div
      className="relative flex items-center justify-center min-h-screen bg-cover bg-center text-white"
      style={{ backgroundImage: "url('Background.png')" }}
    >
      <div className="absolute inset-0 bg-[#1C1B1B] opacity-90 lg:bg-gradient-to-b lg:from-[#000] lg:via-[#1C1B1B]/65 lg:to-[#000] z-0"></div>

      <div className="relative p-8 md:p-16 text-center w-full h-screen flex flex-col items-center justify-center z-10">
        <div className="lg:absolute z-10 lg:top-5 lg:left-[120px]">
          <img src="logo.png" alt="HandsPlay Logo" className="mb-6 w-[120px]" />
        </div>
        <div className="lg:max-w-3xl">
          <div className="mb-10">
            <h1 className="lg:text-5xl mobile:text-3xl font-bold mb-6">
              Você se perdeu?
            </h1>
            <p className="lg:text-3xl font-thin mobile:text-xl mb-6">
              Desculpe, mas não encontramos essa página.
              <br />
              Encontre seus títulos favoritos na página inicial.
            </p>
          </div>
          <div className="flex justify-center">
            <Link href="/">
              <div className="bg-yellow text-black flex items-center lg:w-64 px-6 py-3 rounded font-semibold text-lg hover:bg-yellow-600 transition-colors">
                Catálogo Handsplay <FaArrowCircleRight className="ml-2" />
              </div>
            </Link>
          </div>
          <p className="mt-32 text-3xl text-gray-300">
            <span className="font-bold text-yellow">|</span> Código de erro -{" "}
            <span className="font-bold">404</span>
          </p>
        </div>
      </div>
    </div>
  );
}
