"use client";
import { useState, useEffect } from "react";
import { GiCancel } from "react-icons/gi";
import { HiArrowRightCircle } from "react-icons/hi2";

const CreatePassword = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);

  useEffect(() => {
    const storedEmail = localStorage.getItem("email");
    if (storedEmail) {
      setEmail(storedEmail);
    }
  }, []);

  const handleSubmit = () => {
    if (password === "") {
      setError("A senha é obrigatória.");
      return;
    }

    if (password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    console.log("Senha criada com sucesso");
    localStorage.setItem("password", password);
    setIsPasswordValid(true);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);

    if (e.target.value !== "") {
      setError("");
    }
  };

  const handleEmailVerification = () => {
    setIsEmailVerified(true);
  };

  if (isEmailVerified) {
    return (
      <div className="relative z-10 p-8 rounded-lg text-center max-w-xl">
        <div className="mb-12 flex justify-center">
          <img src="/checked.png" alt="checked" />
        </div>
        <h1 className="text-white text-3xl font-bold mb-9">
          Email verificado com sucesso!
        </h1>
        <p className="text-gray-300 mb-10">
          Seu email está validado, agora você ficará informado de todas as
          novidades da <span className="font-bold">HandsPlay</span>
        </p>
        <a className="flex items-center" href="/cadastro/assinatura">
          <button className="bg-yellow flex items-center justify-center w-full h-10 text-black py-3 rounded-lg font-bold text-lg hover:bg-yellow-600 transition">
            Próximo passo <HiArrowRightCircle size={26} className="ml-2" />
          </button>
        </a>
      </div>
    );
  }

  if (isPasswordValid) {
    return (
      <div className="relative z-10 p-8 rounded-lg text-center max-w-xl">
        <div className="mb-12 flex justify-center">
          <img src="/alerta.png" alt="alerta" />
        </div>
        <h1 className="text-white text-3xl font-bold mb-9">
          Verifique seu email
        </h1>
        <p className="text-gray-300 mb-6">
          Para confirmar, clique no link que enviamos para <br />
          <span className="text-white font-bold">{email}</span>
        </p>
        <p className="text-gray-300 mb-6">
          A verificação do seu email aumenta a segurança da conta e ajuda você a
          receber comunicações importantes da HandsPlay.
        </p>
        <button
          className="bg-black border border-white text-white py-2 px-[60px] rounded mt-4 hover:bg-yellow hover:text-black transition"
          onClick={handleEmailVerification}
        >
          Pular <HiArrowRightCircle size={20} className="inline ml-2" />
        </button>
      </div>
    );
  }

  return (
    <div className="relative z-10 p-8 rounded-lg text-center max-w-md">
      <h1 className="text-white text-start text-3xl font-bold mb-4">
        Bem vindo a HandsPlay
      </h1>
      <p className="text-gray-300 text-start mb-6">
        Crie uma senha para sua assinatura
      </p>

      <div className="text-left mb-6">
        <p className="text-white text-xs">Email:</p>
        <p className="text-gray-300">{email}</p>
      </div>

      <div className="relative mb-4 w-full">
        <input
          id="password"
          type="password"
          required
          className={`peer w-full p-4 h-[60px] pl-3 text-lg bg-[#000] border opacity-50 text-white rounded focus:outline-none ${
            error ? "border-red-500 bg-transparent" : "border-white"
          }`}
          value={password}
          onChange={handlePasswordChange}
        />
        <label
          htmlFor="password"
          className="absolute left-3 top-4 text-white text-lg transition-all peer-focus:top-1 peer-focus:text-sm peer-valid:top-1 peer-valid:text-sm"
        >
          Crie uma senha
        </label>
        {error && (
          <p className="text-red-500 mt-2 flex items-center">
            <GiCancel className="mr-1" />
            {error}
          </p>
        )}
      </div>

      <button
        className="bg-yellow flex items-center justify-center w-full h-10 text-black py-3 rounded-lg font-bold text-lg hover:bg-yellow-500 transition"
        onClick={handleSubmit}
      >
        Próximo passo <HiArrowRightCircle size={26} className="ml-2" />
      </button>
    </div>
  );
};

export default CreatePassword;
