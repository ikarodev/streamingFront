import Footer from "@/components/Footer"
import { NavBarConfig } from "@/components/Navbar"
import Navbar from "@/components/navMobileBaixo"
import NavbarCima from "@/components/navMobileCima"
import TrocarPerfil from "@/components/TrocarPerfil"

const MinhaHandsplay = () => {
  return (
    <div className="min-h-screen flex-1 flex flex-col justify-between bg-black">
      <div className="laptop:max-w-[900px] laptop:w-full laptop:mx-auto laptop:justify-center laptop:h-full">
        <div className="p-2">
          <NavbarCima />
          <NavBarConfig />
          <h2 className="mb-3 text-[20px] text-white font-bold">Minha HANDSplay</h2>
        </div>
        <div className="flex-1 min-h-max">
          <TrocarPerfil />
        </div>
        <div className="laptop:hidden w-full fixed bottom-0 z-50">
          <Navbar />
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default MinhaHandsplay