"use client";
import { lista, Movie } from "@/components/Carrossel/Carrossel";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import NavCima from "@/components/navMobileCima";
import NavBaixo from "@/components/navMobileBaixo";
import VideoPlayerHome from "@/components/VideoPlayerHome/VideoPlayerHome";
import { useEffect, useState } from "react";
import Modal from "@/components/Modal/modal";
import Card from "@/components/Cards/card";
import { FaCircleChevronDown } from "react-icons/fa6";
import { IoIosCloseCircleOutline } from "react-icons/io";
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

const Series = () => {
  const [scrolled, setScrolled] = useState(false);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedGenero, setSelectedGenero] = useState("Todos");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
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

  const filteredFilmes =
    selectedGenero === "Todos"
      ? lista
      : lista.filter((filme) => filme.genero === selectedGenero);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleGeneroSelect = (genero: string) => {
    setSelectedGenero(genero);
    setIsDropdownOpen(false);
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
            scrolled ? "mobile:fixed" : "mobile:relative"
          } lg:fixed top-0 z-40`}
        >
          <NavCima />
        </div>

        <div className="w-full flex flex-col items-center mobile:flex-1 mobile:pb-20 lg:pb-0">
          <div className="w-full lg:absolute block">
            <Navbar />
            <div
              className={`flex items-center lg:top-24 mobile:ml-3 lg:ml-12 mb-2 justify-start ${
                isDropdownOpen ? "z-40" : "z-10"
              } lg:absolute lg:w-[80%] text-white`}
            >
              <button
                onClick={returnHome}
                className="mobile:block lg:hidden mr-6"
              >
                <IoCloseCircle size={32} className="text-white" />
              </button>
              <span className="lg:text-4xl mobile:text-xl mr-6">Séries</span>
              <button
                onClick={toggleDropdown}
                className="text-white border border-white rounded bg-black px-2 py-1 flex items-center"
              >
                Categorias <FaCircleChevronDown className="ml-2" />
              </button>
              {isDropdownOpen && (
                <div
                  className="
                  mobile:fixed mobile:w-full mobile:h-full mobile:items-center mobile:justify-center mobile:z-40

                  lg:absolute lg:top-full lg:flex-wrap lg:h-40 lg:max-w-[400px] lg:justify-start

                  px-3 py-3 flex flex-col top-0 left-0 mt-2 bg-black text-white rounded-md shadow-lg"
                >
                  <div className="mobile:block lg:hidden absolute top-2 right-2">
                    <button onClick={toggleDropdown}>
                      <IoIosCloseCircleOutline size={32} />
                    </button>
                  </div>
                  {generos.map((genero) => (
                    <button
                      key={genero}
                      onClick={() => handleGeneroSelect(genero)}
                      className={`${
                        selectedGenero === genero ? "text-yellow" : ""
                      } max-w-32 mobile:w-full mobile:py-5 lg:py-0 lg:text-left text-center hover:bg-gray-700`}
                    >
                      {genero}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className=" mobile:relative">
            <VideoPlayerHome
              src="https://www.w3schools.com/html/mov_bbb.mp4"
              type="mp4"
              modalIsOpen={modalIsOpen}
            />
          </div>

          {modalIsOpen && selectedMovie && (
            <div
              className={`lg:fixed lg:top-0 lg:left-0 mobile:fixed w-full h-full z-50 flex items-center justify-center`}
            >
              <Modal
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

          <div className="w-full grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-3 mobile:grid-cols-2 gap-4 mt-6 mobile:px-3 laptop:px-10">
            {filteredFilmes.map((filme) => (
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

export default Series;
