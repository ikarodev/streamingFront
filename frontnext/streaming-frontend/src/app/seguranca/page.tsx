"use client";
import NavCima from "@/components/navMobileCima";
import NavBaixo from "@/components/navMobileBaixo";
import ContaMobile from "@/components/ContaMobile";
import Footer from "@/components/Footer";
import { NavBarConfig } from "@/components/Navbar";

const Security = () => {
  return (
    <main className="mobile:h-full bg-black flex flex-col min-h-screen justify-between w-full">
      <div className="text-white flex flex-col justify-between flex-1 bg-black mobile:p-2 laptop:max-w-[900px] laptop:w-full laptop:mx-auto laptop:justify-center laptop:h-full">
        <NavCima />
        <NavBarConfig />
        <div className="flex-1 min-h-max sm:overflow-y-auto bg-black">
          <h2 className="mb-6 text-[20px] laptop:hidden font-bold">Minha HANDSplay</h2>
          <ContaMobile />
        </div>
        <NavBaixo />
      </div>
      <Footer />
    </main>
  );
};

export default Security;
