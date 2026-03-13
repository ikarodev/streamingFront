"use client";
import CarrosselEp from "@/components/Carrossel/CarroselEp";
import { useRouter } from "next/navigation";
import React, { useRef, useState, useEffect } from "react";
import { BsCollectionPlay } from "react-icons/bs";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";
import {
  FaExpand,
  FaForwardStep,
  FaGear,
  FaPause,
  FaPlay,
} from "react-icons/fa6";
import { IoArrowBackCircle } from "react-icons/io5";
import { MdForward10, MdReplay10 } from "react-icons/md";
import { PiScreencastBold } from "react-icons/pi";

export const temporadas = [
  {
    title: "Temporada 1",
    episodes: [
      {
        title: "Pilot",
        description: "Leonard e Sheldon conhecem a vizinha Penny.",
        image: "/imagens/image1.jpg",
      },
      {
        title: "The Big Bran Hypothesis",
        description: "Sheldon reorganiza o apartamento de Penny.",
        image: "/imagens/image2.jpg",
      },
      {
        title: "The Fuzzy Boots Corollary",
        description: "Leonard pede Penny para sair.",
        image: "/imagens/image3.jpg",
      },
      {
        title: "The Fuzzy Boots Corollary",
        description: "Leonard pede Penny para sair.",
        image: "/imagens/image3.jpg",
      },
      {
        title: "The Fuzzy Boots Corollary",
        description: "Leonard pede Penny para sair.",
        image: "/imagens/image3.jpg",
      },
    ],
  },
  {
    title: "Temporada 2",
    episodes: [
      {
        title: "The Bad Fish Paradigm",
        description:
          "Penny e Leonard lidam com as consequências do primeiro encontro.",
        image: "/imagens/image4.jpg",
      },
      {
        title: "The Codpiece Topology",
        description: "Leonard começa a namorar Leslie Winkle.",
        image: "/imagens/image5.jpg",
      },
      {
        title: "The Barbarian Sublimation",
        description: "Sheldon vicia Penny em um videogame online.",
        image: "/imagens/image6.jpg",
      },
    ],
  },
  {
    title: "Temporada 3",
    episodes: [
      {
        title: "The Electric Can Opener Fluctuation",
        description:
          "Sheldon se muda para o Texas depois de ser enganado pelos amigos.",
        image: "/imagens/image1.jpg",
      },
      {
        title: "The Jiminy Conjecture",
        description: "Leonard e Penny tentam ajustar seu relacionamento.",
        image: "/imagens/image2.jpg",
      },
      {
        title: "The Gothowitz Deviation",
        description: "Sheldon tenta modificar o comportamento de Penny.",
        image: "/imagens/image3.jpg",
      },
    ],
  },
  {
    title: "Temporada 4",
    episodes: [
      {
        title: "The Robotic Manipulation",
        description: "Sheldon vai em seu primeiro encontro.",
        image: "/imagens/image4.jpg",
      },
      {
        title: "The Cruciferous Vegetable Amplification",
        description: "Sheldon tenta se tornar imortal.",
        image: "/imagens/image5.jpg",
      },
      {
        title: "The Zazzy Substitution",
        description: "Sheldon adota uma dúzia de gatos.",
        image: "/imagens/image3.jpg",
      },
    ],
  },
];

interface IVideoPlayer {
  tipo: "Filme" | "Série";
}

const VideoPlayer: React.FC<IVideoPlayer> = ({ tipo }) => {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [controlsVisible, setControlsVisible] = useState<boolean>(true);
  const [episodios, setEpisodios] = useState(false);

  useEffect(() => {
    const hideControlsTimeout = setTimeout(() => {
      if (isPlaying) {
        setControlsVisible(false);
      }
    }, 3000);

    return () => clearTimeout(hideControlsTimeout);
  }, [isPlaying]);

  const back = () => {
    router.back();
  };

  const handleMouseMove = () => {
    setControlsVisible(true);
    if (isPlaying) {
      const hideControlsTimeout = setTimeout(() => {
        setControlsVisible(false);
      }, 5000);
      return () => clearTimeout(hideControlsTimeout);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && !isDragging) {
      const current = videoRef.current.currentTime;
      const duration = videoRef.current.duration;
      setCurrentTime(current);
      setProgress((current / duration) * 100);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const seekTime =
        ((e.clientX - rect.left) / rect.width) * videoRef.current.duration;
      videoRef.current.currentTime = seekTime;
      setProgress((seekTime / videoRef.current.duration) * 100);
      setCurrentTime(seekTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
      setControlsVisible(true);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleRewind = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(
        videoRef.current.currentTime - 10,
        0
      );
    }
  };

  const handleForward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.min(
        videoRef.current.currentTime + 10,
        videoRef.current.duration
      );
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`;
  };

  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleDrag = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (isDragging && videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const seekTime =
        ((e.clientX - rect.left) / rect.width) * videoRef.current.duration;
      videoRef.current.currentTime = seekTime;
      setProgress((seekTime / videoRef.current.duration) * 100);
      setCurrentTime(seekTime);
    }
  };

  const handleDragEnd = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    setIsDragging(false);
    handleDrag(e);
  };

  const handleFullScreen = () => {
    if (containerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        containerRef.current.requestFullscreen();
      }
    }
  };

  const openEpisodios = () => {
    setEpisodios(!episodios);
  };

  const handleNextEpisode = () => {};

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen bg-black text-white"
      onMouseMove={handleMouseMove}
      onClick={handleMouseMove}
    >
      <div
        className={`absolute z-10 top-0 left-0 right-0 flex items-center justify-between p-4 bg-black bg-opacity-50 transition-opacity duration-300 ${
          controlsVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <button onClick={back} className="text-white flex items-center gap-1">
          <IoArrowBackCircle size={20} />
          Voltar
        </button>
        <h3 className="text-center text-lg">{tipo}: The Big Bang Theory</h3>
        <button className="text-white">
          <FaGear />
        </button>
      </div>

      {/* Video */}
      <video
        ref={videoRef}
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        className="w-full h-full"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Bottom Controls */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          controlsVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex items-center space-x-4 lg:hidden">
          <button onClick={handleRewind} className="text-white">
            <MdReplay10 size={50} />
          </button>
          <button onClick={togglePlayPause} className="text-white">
            {isPlaying ? <FaPause size={50} /> : <FaPlay size={50} />}
          </button>
          <button onClick={handleForward} className="text-white">
            <MdForward10 size={50} />
          </button>
        </div>
      </div>

      <div
        className={`mobile:fixed mobile:top-0 mobile:left-0 lg:absolute z-50 w-full h-full lg:h-[400px] ${
          episodios ? "flex" : "hidden"
        }`}
      >
        <CarrosselEp
          showCloseButton={true}
          temporadas={temporadas}
          onClose={openEpisodios}
          px="20px"
          py="40px"
        />
      </div>

      <div
        className={`absolute bottom-0 left-0 right-0 p-2 bg-black bg-opacity-50 transition-opacity duration-300 ${
          controlsVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex items-center">
          <div
            className="relative w-full h-1 mr-1 bg-white rounded cursor-pointer"
            onClick={handleSeek}
            onMouseMove={isDragging ? handleDrag : undefined}
            onMouseUp={handleDragEnd}
          >
            <div
              className="absolute left-0 top-0 rounded h-full bg-yellow "
              style={{ width: `${progress}%` }}
            ></div>
            <div
              className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-yellow rounded-full h-2 w-2 cursor-pointer"
              style={{ left: `calc(${progress}% - 8px)` }}
              onMouseDown={handleDragStart}
            ></div>
          </div>

          {/* Time Info */}
          <div className="flex justify-between text-sm mt-1">
            <span>{formatTime(currentTime)}</span>/
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-center">
            {tipo === "Série" && (
              <button onClick={openEpisodios} className="mr-4 lg:hidden">
                <BsCollectionPlay size={25} />
              </button>
            )}
            <div className="flex items-center lg:space-x-4">
              <button
                onClick={togglePlayPause}
                className="text-white hidden lg:block"
              >
                {isPlaying ? <FaPause size={25} /> : <FaPlay size={25} />}
              </button>
              {tipo === "Série" && (
                <button
                  onClick={handleNextEpisode}
                  className="flex items-center"
                >
                  <FaForwardStep size={25} />
                  <span className="lg:hidden">Proximo episódio</span>
                </button>
              )}
              <button
                onClick={handleRewind}
                className="text-white hidden lg:block"
              >
                <MdReplay10 size={27} />
              </button>
              <button
                onClick={handleForward}
                className="text-white hidden lg:block"
              >
                <MdForward10 size={27} />
              </button>
              <button
                onClick={toggleMute}
                className="text-white hidden lg:block"
              >
                {isMuted ? (
                  <FaVolumeMute size={25} />
                ) : (
                  <FaVolumeUp size={25} />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center">
            {tipo === "Série" && (
              <button onClick={openEpisodios} className="mr-7 mobile:hidden lg:flex">
                <BsCollectionPlay size={25} />
              </button>
            )}
            <button className="text-white">
              <PiScreencastBold size={25} />
            </button>
            <button onClick={handleFullScreen} className="text-white ml-7">
              <FaExpand size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
