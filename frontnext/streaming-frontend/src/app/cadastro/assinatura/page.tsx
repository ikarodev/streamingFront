import Planos from "@/components/Cadastro/escolherPlano";
import Footer from "@/components/Footer";

const Assinatura = () => {
  return (
    <main className="relative flex flex-col min-h-screen">
      <nav className="w-full px-8 md:px-12 py-5 flex items-center justify-between absolute top-0 left-0 z-40 bg-transparent">
        <img src="/logo.png" alt="logo" className="h-10 md:h-12" />
        <button className="bg-yellow ml-2 text-black h-12 md:h-[60px] px-4 md:px-6 py-2 md:py-3 rounded-lg font-bold text-sm md:text-lg hover:bg-yellow-500 transition">
          <a className="flex items-center" href="/login">
            Sair
          </a>
        </button>
      </nav>

      <div className="flex-grow flex items-center justify-center pt-16 pb-8 md:pt-20">
        <Planos />
      </div>

      <Footer />
    </main>
  );
};

export default Assinatura;
