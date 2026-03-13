"use client";
import React, { useRef } from "react";
import { PiInfo } from "react-icons/pi";
import { FaPlay } from "react-icons/fa";
import { FiPlusCircle } from "react-icons/fi";
import { GoPlus } from "react-icons/go";
import { ButtonWhatch, MyListButton } from "../Buttons.tsx/buttons";
import { Movie } from "../Carrossel/Carrossel";
import WordModal from "../modalCard/modalCard";

interface VideoPlayerHomeProps {
  src: string;
  type: string;
  modalIsOpen: boolean;
  toggleModal?: () => void;
}

const lista = [ 
  {
    id: 3,
    title: "Filme 3",
    image: "/imagens/image3.jpg",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    lancamento: "2022",
    tipo: "Filme",
    duracao: "2h 30m",
    genero: "Ação",
    cassificacao: "14",
    descricao: "Descrição do Filme 3",
    elenco: "Ator 1, Ator 2",
  },
]

const VideoPlayerHome: React.FC<VideoPlayerHomeProps> = ({
  src,
  type,
  modalIsOpen,
  toggleModal,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);


  return (
    <div className="mobile:flex mobile:items-center mobile:relative">
      <video
        className="lg:h-[95vh] mobile:h-[40vh] sm:h-[80vh] left-0 w-screen object-cover opacity-10 mobile:overflow-hidden"
        ref={videoRef}
        autoPlay
        loop
        muted
        controls={false}
        src={src}
        typeof={type}
      ></video>
      <div className="left-0 lg:left-[3%] md:left-[5%] absolute top-[300px] mobile:w-full laptop:w-6/12">
        <p className="mobile:hidden laptop:block text-white text-[15px] lg:text-[40px] md:text-[20px] font-bold">
          <WordModal content="As tranças do Rei Careca"/>
        </p>
        <p
          className={`mobile:hidden ${
            modalIsOpen ? "hidden" : "laptop:block"
          } text-white text-[10px] lg:text-[20px] md:text-[15px] mt-4 w-3/4`}
        >
          Aqui é uma descrição muito legal, as tranças do rei careca que nunca
          foram vistas no reino de tao tao distante.
        </p>
      </div>
      <div className="flex lg:justify-start mobile:justify-between mobile:absolute mobile:items-center mobile:w-full lg:w-6/12 lg:top-[520px] mobile:top-[80%] sm:top-[70%] laptop:mt-3 gap-3 mobile:p-2 mobile:h-10 left-0 lg:left-[3%] ">
        <ButtonWhatch />
        <button         
          className={`mobile:hidden ${
            modalIsOpen ? "hidden" : "laptop:flex"
          } bg-gray-500 text-white rounded-full lg:w-11 lg:h-11 text-[12px] lg:text-lg font-semibold items-center justify-center hover:bg-white hover:bg-opacity-30`}
        >
          <PiInfo size={30} />
        </button>
        <MyListButton />
      </div>
    </div>
  );
};

export default VideoPlayerHome;
