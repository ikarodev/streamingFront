"use client";
import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaChevronRight } from "react-icons/fa6";
import { ModalProps } from "../Modal/modal";
import Card from "../Cards/card";

export const lista = [
  {
    id: 1,
    title: "Filme 1",
    image: "/imagens/image1.jpg",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    lancamento: "2022",
    tipo: "Filme",
    duracao: "2h 30m",
    genero: "Ação",
    cassificacao: "14",
    descricao: "Descrição do Filme 1",
    elenco: "Ator 1, Ator 2",
  },
  {
    id: 2,
    title: "Filme 2",
    image: "/imagens/image2.jpg",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    lancamento: "2022",
    tipo: "Serie",
    duracao: "2h 30m",
    genero: "Terror",
    cassificacao: "14",
    descricao: "Descrição do Filme 2",
    elenco: "Ator 1, Ator 2",
  },
  {
    id: 3,
    title: "Filme 3",
    image: "/imagens/image3.jpg",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    lancamento: "2022",
    tipo: "Filme",
    duracao: "2h 30m",
    genero: "Animação",
    cassificacao: "14",
    descricao: "Descrição do Filme 3",
    elenco: "Ator 1, Ator 2",
  },
  {
    id: 4,
    title: "Filme 4",
    image: "/imagens/image4.jpg",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    lancamento: "2022",
    tipo: "Filme",
    duracao: "2h 30m",
    genero: "Ação",
    cassificacao: "14",
    descricao: "Descrição do Filme 4",
    elenco: "Ator 1, Ator 2",
  },
  {
    id: 5,
    title: "Filme 5",
    image: "/imagens/image5.jpg",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    lancamento: "2022",
    tipo: "Filme",
    duracao: "2h 30m",
    genero: "Ação",
    cassificacao: "14",
    descricao: "Descrição do Filme 5",
    elenco: "Ator 1, Ator 2",
  },
];

interface CarrosselProps {
  modalIsOpen?: (movie: Movie) => void;
  genero?: string;
}

export interface Movie {
  id: number;
  title: string;
  image: string;
  src: string;
  lancamento: string;
  tipo: "Filme" | "Serie";
  duracao: string;
  genero: string;
  cassificacao: string;
  descricao: string;
  elenco: string;
}

const Carrossel: React.FC<CarrosselProps> = ({ modalIsOpen, genero }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = React.useRef<Slider>(null);

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    afterChange: (current: number) => setCurrentSlide(current),
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 1,
          infinite: true,
          dots: false,
          arrows: false,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          arrows: false,
        },
      },
      {
        breakpoint: 540,
        settings: {
          slidesToShow: 2.5,
          slidesToScroll: 1.5,
          arrows: false,
        },
      },
      {
        breakpoint: 375,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          arrows: false,
        },
      },
    ],
  };

  return (
    <div className="container min-w-full min-h-full flex flex-col justify-center">
      <div className="flex items-center justify-between w-full mb-3">
        {genero && (
          <h1 className="text-white flex items-center">
            {genero}
            <span className="text-yellow">
              <FaChevronRight />
            </span>
          </h1>
        )}

        <a href="" className="text-white laptop:hidden flex items-center">
          Ver tudo
          <span className="text-yellow">
            <FaChevronRight />
          </span>
        </a>

        <div className="mobile:hidden relative lg:flex items-center justify-end z-10">
          <CustomPrevArrow onClick={() => sliderRef.current?.slickPrev()} />
          <PageIndicators
            currentSlide={currentSlide}
            slideCount={lista.length}
          />
          <CustomNextArrow onClick={() => sliderRef.current?.slickNext()} />
        </div>
      </div>
      <Slider ref={sliderRef} {...settings} className="min-w-full h-full">
        {lista.map((item) => (
          <div key={item.id} onClick={() => modalIsOpen(item)} className="px-1">
            <Card image={item.image} title={item.title} />
            <h3 className="text-left mt-1 text-white">{item.title}</h3>
          </div>
        ))}
      </Slider>
    </div>
  );
};

interface ArrowProps {
  onClick?: () => void;
}

const CustomPrevArrow: React.FC<ArrowProps> = ({ onClick }) => (
  <div
    className="mobile:hidden laptop:flex custom-arrow custom-prev bg-yellow-500 rounded-full w-10 h-10 flex justify-center items-center cursor-pointer"
    onClick={onClick}
  >
    <svg
      className="w-6 h-6 text-yellow"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <circle
        cx="10"
        cy="10"
        r="9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        fillRule="evenodd"
        d="M12.293 4.293a1 1 0 011.414 1.414L9.414 10l4.293 4.293a1 1 0 01-1.414 1.414l-5-5a1 1 0 010-1.414l5-5z"
        clipRule="evenodd"
      />
    </svg>
  </div>
);

const CustomNextArrow: React.FC<ArrowProps> = ({ onClick }) => (
  <div
    className="mobile:hidden laptop:flex custom-arrow custom-next bg-yellow-500 rounded-full w-10 h-10 flex justify-center items-center cursor-pointer"
    onClick={onClick}
  >
    <svg
      className="w-6 h-6 text-yellow"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <circle
        cx="10"
        cy="10"
        r="9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        fillRule="evenodd"
        d="M7.707 15.707a1 1 0 01-1.414-1.414L10.586 10 6.293 5.707a1 1 0 011.414-1.414l5 5a1 1 0 010 1.414l-5 5z"
        clipRule="evenodd"
      />
    </svg>
  </div>
);

interface PageIndicatorsProps {
  currentSlide: number;
  slideCount: number;
}

const PageIndicators: React.FC<PageIndicatorsProps> = ({ currentSlide }) => {
  const dots: React.ReactNode[] = [];
  const maxDots = 3;

  for (let i = 0; i < maxDots; i++) {
    dots.push(
      <span
        key={i}
        className={`w-2 h-2 rounded-full ${
          i === currentSlide ? "bg-yellow" : "bg-white"
        }`}
      />
    );
  }

  return (
    <div className="mobile:hidden laptop:flex flex items-center space-x-1">
      {dots}
    </div>
  );
};

export default Carrossel;
