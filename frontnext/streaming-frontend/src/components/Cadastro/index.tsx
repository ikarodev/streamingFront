'use client';
import { useState } from "react";
import { HiArrowRightCircle } from "react-icons/hi2";

const Register = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (email === "") {
      setError("O email é obrigatório.");
      return;
    }
    localStorage.setItem("email", email);
    window.location.href = "cadastro/criar-senha";
  };

  return (
    <div className="relative z-10 p-8 rounded-lg text-center max-w-5xl">
      <h1 className="text-white mobile:text-3xl lg:text-5xl font-bold mb-6">
        Assista seus filmes, séries e documentários favoritos, sem limites
      </h1>
      <p className="text-gray-300 mobile:text-xl lg:text-3xl mb-16">
        Assista onde quiser em todos os dispositivos.
      </p>

      <div className="relative mb-4 w-full flex flex-col items-center">
        <div className="text-white text-xl mb-4">
          <p>Insira o seu email para criar a sua assinatura</p>
        </div>

        <div className="relative flex items-center mobile:flex-col max-w-[600px] w-full">
          <input
            id="email"
            type="email"
            required
            className={`peer mobile:mb-2 lg:mb-0 w-full p-4 h-[60px] pl-3 text-lg bg-[#000] opacity-50 text-white rounded focus:outline-none ${
              error ? "border-red-500" : ""
            }`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label
            htmlFor="email"
            className="absolute left-3 top-4 text-white text-lg transition-all peer-focus:top-1 peer-focus:text-sm peer-valid:top-1 peer-valid:text-sm"
          >
            Insira o seu email
          </label>

          <button
            className="bg-yellow w-full lg:ml-2 flex items-center justify-center text-black h-[60px] px-6 py-3 rounded-lg font-bold text-lg hover:bg-yellow-500 transition"
            onClick={handleSubmit}
          >
            Avançar <HiArrowRightCircle size={26} className="ml-2" />
          </button>
        </div>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </div>
    </div>
  );
};

export default Register;
