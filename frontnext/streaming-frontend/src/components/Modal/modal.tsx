import React, { useState, useRef } from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { BsDot } from "react-icons/bs";
import Carrossel from "../Carrossel/Carrossel";
import { ButtonWhatch, MyListButton } from "../Buttons.tsx/buttons";
import Link from "next/link";
import CarrosselEp from "../Carrossel/CarroselEp";
import { temporadas } from "../VideoPlayer/VideoPlayer";
import { PiBellFill } from "react-icons/pi";

export interface ModalProps {
  isSoon: boolean;
  onClose: () => void;
  id?: string;
  titulos?: string;
  lancamento: string;
  tipo: "Filme" | "Serie";
  duracao: string;
  genero?: string;
  cassificacao: string;
  descricao: string;
  elenco: string;
  src: string;
  episodios?: string[];
  temporadas?: string[];
}

const getClassificacaoColor = (classificacao: string): string => {
  switch (classificacao) {
    case "L":
      return "green";
    case "10":
      return "blue";
    case "12":
      return "yellow";
    case "14":
      return "orange";
    case "16":
      return "red";
    case "18":
      return "darkred";
    default:
      return "grey";
  }
};

const Modal = ({ onClose, ...props }: ModalProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const classificacaoColor = getClassificacaoColor(props.cassificacao);

  return (
    <div className="w-full h-full lg:mx-auto lg:w-[850px] lg:h-[600px] flex z-50 items-center justify-center overflow-auto bg-black">
      <div className="w-full h-full bg-black rounded-lg relative">
        <div className="flex justify-end absolute cursor-pointer right-2 top-2 z-10">
          <div className="flex items-center justify-start w-[90px] h-[35px] bg-black rounded-md p-2">
            <p className="text-white text-[14px]">Fechar</p>
            <IoIosCloseCircleOutline
              onClick={onClose}
              size={35}
              color="white"
            />
          </div>
        </div>
        <div className="w-full lg:mb-5 relative">
          <video
            src={props.src}
            autoPlay
            ref={videoRef}
            loop
            muted
            className="w-screen object-contain lg:max-h-[480px]"
          />
          {props.isSoon ? (
            <div className="flex mobile:py-5 mobile:px-2 lg:px-0 lg:ml-7 lg:top-2 z-10">
              <button className="mobile:w-full lg:w-32 flex items-center bg-white rounded p-2">
                <PiBellFill size={32}/>
                <span className="text-black font-semibold">Lembrar</span>
              </button>
            </div>
          ) : (
            <div className="flex gap-2 mobile:py-5 mobile:px-2 lg:px-0 lg:ml-7 lg:top-2 z-10">
              <Link
                className="mobile:w-full lg:w-36"
                href={{
                  pathname: `/video-player`,
                  // query: {
                  //   id: props.id,
                  //   titulos: props.titulos,
                  //   tipo: props.tipo,
                  //   src: props.src,
                  // },
                }}
              >
                <ButtonWhatch />
              </Link>
              <MyListButton />
            </div>
          )}
        </div>
        <div className="text-white mx-2 lg:ml-7 mb-12">
          <div className="flex items-center mb-7">
            <p>{props.lancamento}</p>
            <BsDot className="mx-1" />
            <p>{props.tipo}</p>
            <BsDot className="mx-1" />
            <p>{props.duracao}</p>
            <BsDot className="mx-1" />
            <p
              className="text-black px-1 rounded font-bold"
              style={{ backgroundColor: classificacaoColor }}
            >
              A{props.cassificacao}
            </p>
          </div>
          <div className="lg:flex lg:justify-between">
            <p className="mb-7 lg:w-[450px]">{props.descricao}</p>
            <div className="rounded-lg mobile:w-full mobile:h-[408px] lg:mr-5 lg:h-[250px] lg:w-[250px] bg-neutral-950 mb-7"></div>
          </div>

          {props.isSoon === false && props.tipo === "Serie" && (
            <div className="lg:max-w-[850px]">
              <CarrosselEp
                px="0"
                py="20px"
                showCloseButton={false}
                temporadas={temporadas}
              />
            </div>
          )}

          <div className="mb-[50px]">
            <Carrossel genero="Sugestões para você" modalIsOpen={onClose} />
          </div>
          <div>
            <h2 className="font-thin">
              Informações sobre{" "}
              <span className="font-bold">{props.titulos}</span>
            </h2>
            <p>
              <span className="text-grey mb-2">Elenco: </span>
              {props.elenco}
            </p>
            <p>
              <span className="text-grey mb-2">Genero: </span>
              {props.genero}
            </p>
            <p>
              <span className="text-grey mb-2">Classificação etária: </span>
              <span
                className="text-black p-1 rounded font-bold"
                style={{ backgroundColor: classificacaoColor }}
              >
                A{props.cassificacao}
              </span>
            </p>
            <p className="pb-12">
              Não recomendado para menores de {props.cassificacao} anos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
