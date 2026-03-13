'use client'
import { ForgotPassword } from "@/components/Login/recSenha"
import Footer from "@/components/Footer"

const RecuperarSenha = () => {

  return (
    <main className="flex flex-col min-h-screen bg-black">
      <div className="relative flex-grow h-screen">
        <img
          src="/logo.png"
          alt="logo"
          className="w-24 mb-2 absolute top-5 left-1/2 transform -translate-x-1/2 z-40"
        />
        <img
          src="/Background.png"
          alt="background"
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-black opacity-80"></div>
        <div className="absolute inset-0 flex items-center justify-center">
        <ForgotPassword onCancel={() => {}} />
        </div>
      </div>
      <Footer />
    </main>
  )
}

export default RecuperarSenha