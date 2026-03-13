"use client";
import { lista, Movie } from "@/components/Carrossel/Carrossel";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import NavCima from "@/components/navMobileCima";
import NavBaixo from "@/components/navMobileBaixo";
import { useEffect, useState } from "react";
import Modal from "@/components/Modal/modal";
import Card from "@/components/Cards/card";
import { IoCloseCircle } from "react-icons/io5";
import { useRouter } from "next/navigation";

const generos = [
  "Todos",
  "Ação",
  "Animação",
  "Ficção Científica",
  "Terror",
  "Romance",
];

const EmBreve = () => {
  const [scrolled, setScrolled] = useState(false);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const openModal = (movie: Movie) => {
    setSelectedMovie(movie);
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
    setSelectedMovie(null);
  };

  const returnHome = () => {
    router.push("/");
  };

  return (
    <main
      className={`bg-black flex flex-col items-center min-h-screen mx-auto`}
    >
      <div
        className={`w-full bg-black flex flex-col justify-between ${
          modalIsOpen ? "overflow-hidden" : ""
        }`}
      >
        <div
          className={`${
            scrolled ? "bg-black opacity-90" : "bg-black"
          } lg:hidden transition-colors duration-200 rounded-lg w-full mobile:p-2 ${
            scrolled ? "mobile:fixed lg:fixed" : "mobile:relative"
          } top-0 z-40`}
        >
          <NavCima />
        </div>

        <div className="w-full flex flex-col items-center mobile:flex-1 mobile:pb-20 lg:pb-0">
          <div className="w-full  block">
            <Navbar />
            <div
              className={`z-40 flex items-center lg:top-24 lg:relative mobile:ml-3 lg:ml-12 mb-2 justify-start lg:w-[80%] text-white`}
            >
              <button
                onClick={returnHome}
                className="mobile:block lg:hidden mr-6"
              >
                <IoCloseCircle size={32} className="text-white" />
              </button>
              <span className="lg:text-4xl mobile:text-xl mr-6">Em Breve</span>
            </div>
          </div>

          {modalIsOpen && selectedMovie && (
            <div
              className={`lg:fixed lg:top-0 lg:left-0 mobile:fixed mobile:top-0 mobile:left-0 w-full h-full z-50 flex items-center justify-center`}
            >
              <Modal
                isSoon={true}
                onClose={closeModal}
                src={selectedMovie.src}
                titulos={selectedMovie.title}
                lancamento={selectedMovie.lancamento}
                tipo={selectedMovie.tipo}
                duracao={selectedMovie.duracao}
                cassificacao={selectedMovie.cassificacao}
                descricao={selectedMovie.descricao}
                elenco={selectedMovie.elenco}
              />
              <div
                onClick={closeModal}
                className="absolute top-0 left-0 w-full h-full bg-black opacity-95"
              ></div>
            </div>
          )}

          <div className="w-full h-1 relative"></div>

          <div className="w-full lg:relative lg:top-24 grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-3 mobile:grid-cols-2 gap-4 mt-6 mobile:px-3 laptop:px-10">
            {lista.map((filme) => (
              <div
                key={filme.id}
                onClick={() => openModal(filme)} // Aqui está a correção
                className="mb-6 lg:w-[300px] lg:h-[250px] md:w-[230px] md:h-[200px] mobile:w-[170px] mobile:h-[110px]"
              >
                <Card image={filme.image} />
                <h3 className="text-white text-start mt-2">{filme.title}</h3>
              </div>
            ))}
          </div>

          <div className="w-full h-full relative laptop:top-[120px]">
            <Footer />
          </div>
        </div>
        <div className="w-full mobile:mt-[350px] fixed bottom-0 z-10">
          <NavBaixo />
        </div>
      </div>
    </main>
  );
};

export default EmBreve;
