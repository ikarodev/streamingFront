import { FaAngleDown } from "react-icons/fa6";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { useState } from "react";
import Slider from "react-slick";
import Card from "../Cards/card";

const settings = {
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 5,
  slidesToScroll: 1,
  arrows: false,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 1,
        infinite: false,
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
        slidesToShow: 3,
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

export interface CarrosselEpProps {
  temporadas: {
    title: string;
    episodes: {
      title: string;
      description: string;
      image: string;
    }[];
  }[];
  showCloseButton?: boolean;
  onClose?: () => void;
  px?: string;
  py?: string;
}

const CarrosselEp = ({
  onClose,
  temporadas,
  showCloseButton,
  px,
  py,
}: CarrosselEpProps) => {
  const [selectedSeason, setSelectedSeason] = useState(0);
  const [seasons, setSeasons] = useState(false);

  const handleSeasonSelect = (index: number) => {
    setSelectedSeason(index);
    setSeasons(false);
  };

  return (
    <div className="mobile:w-screen lg:w-full bg-black lg:bg-darkGrey">
      {showCloseButton && (
        <div className="absolute right-5 top-5 lg:hidden">
          <button onClick={onClose} className="text-white">
            <IoIosCloseCircleOutline size={32} />
          </button>
        </div>
      )}
      <div style={{ padding: `${py} ${px}` }}>
        <div className="flex items-center mb-5">
          <h2 className="text-lg text-white font-semibold mr-10">Episódios</h2>
          <div
            onClick={() => setSeasons(!seasons)}
            className="flex items-center text-sm gap-1 border-2 p-1 border-white cursor-pointer"
          >
            {temporadas[selectedSeason].title} <FaAngleDown />
          </div>
        </div>

        <Slider {...settings} className="w-full h-full">
          {temporadas[selectedSeason].episodes.map((episode, index) => (
            <div key={index} className="px-3">
              <Card image={episode.image} title={episode.title} />
              <h2 className="my-2 text-white">
                EP {index + 1}: {episode.title}
              </h2>
              <p className="font-thin text-white">{episode.description}</p>
            </div>
          ))}
        </Slider>
      </div>

      {seasons && (
        <div className="fixed top-0 left-0 lg:absolute z-20 w-full h-full bg-black">
          <div className="absolute right-5 top-5">
            <button onClick={() => setSeasons(false)} className="text-white">
              <IoIosCloseCircleOutline size={32} />
            </button>
          </div>
          <div className="w-[428px] h-full flex mx-auto my-auto items-center justify-center">
            <ul className="h-[300px]">
              {temporadas.map((temporada, index) => (
                <li
                  key={index}
                  onClick={() => handleSeasonSelect(index)}
                  className="mb-7 cursor-pointer text-white"
                >
                  {temporada.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarrosselEp;
