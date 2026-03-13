"use client";
import Carrossel, { Movie } from "@/components/Carrossel/Carrossel";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import NavCima from "@/components/navMobileCima";
import NavBaixo from "@/components/navMobileBaixo";
import VideoPlayerHome from "@/components/VideoPlayerHome/VideoPlayerHome";
import { useEffect, useState } from "react";
import Modal from "@/components/Modal/modal";

const generos = [
  { id: "Minha-lista", title: "Minha lista" },
  { id: "Ação", title: "Ação" },
  { id: "Animação", title: "Animação" },
  { id: "Aventura", title: "Aventura" },
  { id: "Comédia", title: "Comédia" },
  { id: "Drama", title: "Drama" },
  { id: "Ficção Científica", title: "Ficção Científica" },
  { id: "Fantasia", title: "Fantasia" },
  { id: "Mistério", title: "Mistério" },
  { id: "Romance", title: "Romance" },
  { id: "Terror", title: "Terror" },
];

const Home = () => {
  const [scrolled, setScrolled] = useState(false);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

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

  return (
    <main className={`bg-black flex flex-col items-center min-h-screen mx-auto`}>
      <div className={`w-full bg-black flex flex-col justify-between ${modalIsOpen ? "overflow-hidden" : ""}`}>
        <div
          className={`${scrolled ? "bg-black opacity-90" : "bg-transparent"} transition-colors duration-200 rounded-lg w-full mobile:p-2 fixed top-0 z-40`}
        >
          <NavCima />
        </div>

        <div className="w-full flex flex-col items-center mobile:flex-1 mobile:pb-20 lg:pb-0">
          <Navbar />
          <div>
            <VideoPlayerHome
              src="https://www.w3schools.com/html/mov_bbb.mp4"
              type="mp4"
              modalIsOpen={modalIsOpen}
            />
          </div>

          {modalIsOpen && selectedMovie && (
            <div className={`lg:fixed lg:top-0 lg:left-0 mobile:fixed w-full h-full z-40 flex items-center justify-center`}>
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
              <div onClick={closeModal} className="absolute top-0 left-0 w-full h-full bg-black opacity-95"></div>
            </div>
          )}

          <div className="w-full mt-[30px] mobile:px-3 laptop:px-10">
            {generos.map((genero) => (
              <div key={genero.id} className="w-full h-full mt-[30px] laptop:top-[250px]">
                <Carrossel genero={genero.title} modalIsOpen={openModal} />
              </div>
            ))}
          </div>
          <div className="w-full h-full relative laptop:top-[320px]">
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

export default Home;
