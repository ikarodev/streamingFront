import Register from "@/components/Cadastro";
import CreatePassword from "@/components/Cadastro/criarSenha";
import Footer from "@/components/Footer";
import { HiArrowRightCircle } from "react-icons/hi2";

const Senha = () => {
  return (
    <main>
      <div>
        <div className="relative flex-grow h-screen">
          <nav className="w-full px-8 md:px-12 flex items-center justify-between absolute top-5 z-40">
            <img src="/logo.png" alt="logo" className="h-10 md:h-12" />

            <button className="bg-yellow ml-2  text-black h-[60px] px-6 py-3 rounded-lg font-bold text-lg hover:bg-yellow-500 transition">
              <a className="flex items-center" href="/login">
                Sair
              </a>
            </button>
          </nav>

          <div className="absolute inset-0 flex items-center justify-center">
            <CreatePassword />
          </div>
        </div>
        <Footer />
      </div>
    </main>
  );
};

export default Senha;
