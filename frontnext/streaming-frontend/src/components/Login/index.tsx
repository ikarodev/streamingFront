"use client";
import React, { useState } from "react";
import { HiArrowRightCircle } from "react-icons/hi2";
import { IoIosCloseCircleOutline } from "react-icons/io";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validateEmail = (email: string) => {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  };

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = "Informe seu email";
    } else if (!validateEmail(email)) {
      newErrors.email = "Formato de email inválido";
    }

    if (!password) {
      newErrors.password = "Informe sua senha";
    } else if (password.length < 6) {
      newErrors.password = "A senha deve ter no mínimo 6 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      console.log("Email:", email);
      console.log("Password:", password);
    }
  };

  const inputStyle = `peer w-full pt-6 pb-2 px-3 rounded bg-transparent border text-white transition-all duration-300 ease-in-out focus:outline-none focus:ring-1 focus:ring-yellow`;

  return (
    <div className="flex items-center justify-center min-h-screen bg-cover bg-center">
      <div className="bg-[#000] bg-opacity-60 p-8 md:p-12 rounded-lg w-full max-w-[440px]">
        <h1 className="text-white text-2xl md:text-3xl font-bold mb-6">
          Entrar na Hands<span className="font-thin">Play</span>
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="relative mb-4">
            <input
              type="email"
              id="email"
              className={`${inputStyle} ${errors.email ? "border-red-500" : "border-white"}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder=" "
              required
            />
            <label
              htmlFor="email"
              className={`absolute left-3 top-1/2 transform -translate-y-1/2 transition-all duration-300 ease-in-out text-white text-sm peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-gray-400 peer-focus:top-4 peer-focus:text-xs peer-valid:top-4 peer-valid:text-xs`}
            >
              Email
            </label>
            {errors.email && (
              <p className="text-red-500 text-sm flex items-center mt-1">
                <IoIosCloseCircleOutline size={14} className="mr-1" />
                {errors.email}
              </p>
            )}
          </div>

          <div className="relative mb-4">
            <input
              type="password"
              id="password"
              className={`${inputStyle} ${errors.password ? "border-red-500" : "border-white"}`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=" "
              required
            />
            <label
              htmlFor="password"
              className={`absolute left-3 top-1/2 transform -translate-y-1/2 transition-all duration-300 ease-in-out text-white text-sm peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-gray-400 peer-focus:top-4 peer-focus:text-xs peer-valid:top-4 peer-valid:text-xs`}
            >
              Senha
            </label>
            {errors.password && (
              <p className="text-red-500 text-sm flex items-center mt-1">
                <IoIosCloseCircleOutline size={14} className="mr-1" />
                {errors.password}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between mb-7">
            <label className="inline-flex items-center text-white">
              <input type="checkbox" className="form-checkbox h-4 w-4" />
              <span className="ml-2">Lembrar senha</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-yellow text-black py-3 rounded-lg font-semibold text-lg flex items-center justify-center transition duration-300 ease-in-out hover:bg-yellow-500"
          >
            Entrar{" "}
            <span className="ml-2">
              <HiArrowRightCircle size={26} />
            </span>
          </button>

          <div className="mb-[60px] mt-5 text-center">
            <a href="login/recuperar-senha" className="text-gray-400 hover:text-white">
              Esqueceu sua senha?
            </a>
          </div>

          <div className="mt-4 text-center">
            <span className="text-gray-400">
              Novo na <span className="text-white">HandsPlay</span>?  
            </span>
            <a href="/cadastro" className="text-white font-semibold hover:underline">
              Clique aqui
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
