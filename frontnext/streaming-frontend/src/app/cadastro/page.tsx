import Register from "@/components/Cadastro";
import Footer from "@/components/Footer";
import { HiArrowRightCircle } from "react-icons/hi2";

const Cadastro = () => {
  return (
    <main className="relative flex-grow h-screen flex flex-col">
      <nav className="w-full lg:px-8 md:px-12 mobile:px-4 flex items-center justify-between absolute top-5 z-40">
        <img src="/logo.png" alt="logo" className="h-10 md:h-12" />
        <button className="bg-yellow ml-2 text-black h-[50px] lg:h-[60px] px-4 lg:px-6 rounded-lg font-bold lg:text-lg text-sm hover:bg-yellow-500 transition">
          <a className="flex items-center" href="/login">
            Entrar <HiArrowRightCircle size={20} className="ml-2" />
          </a>
        </button>
      </nav>

      <div className="relative flex-grow">
        <img
          src="/Background.png"
          alt="background"
          className="object-cover w-full h-full"
        />

        <div className="absolute inset-0 bg-[#1C1B1B] opacity-90 lg:bg-gradient-to-b lg:from-[#000] lg:via-[#1C1B1B]/65 lg:to-[#000] z-10"></div>

        <div className="absolute inset-0 flex items-center justify-center z-20 p-4">
          <div className="max-w-lg w-full">
            <Register />
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
};

export default Cadastro;
