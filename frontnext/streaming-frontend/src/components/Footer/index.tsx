import { CiMail } from "react-icons/ci";

const Footer = () => {
  return (
    <footer className="bg-darkGrey text-white py-6 laptop:block mobile:hidden tablet:hidden">
      <div className="laptop:max-w-[900px] xl:max-w-[1200px] mx-auto flex justify-around items-center text-center">
        <div className="max-w-60 w-full flex flex-col">
          <img src="/logo.png" alt="HANDSPlay Logo" className="w-24 mb-2 " />
          <address className="not-italic text-left text-[14px] font-thin">
            Travessa Prefeito Raimundo Santana <br /> Gomes, 206, Centro, Santa
            Brigida
            <br />
            Bahia, CEP: 48570-000
          </address>
        </div>
        <div className="w-[490px] h-[161px] flex flex-col items-center justify-start">
          <div className="flex space-x-4 mt-2">
            <img src="/apoio-financeiro.png" alt="" />
          </div>
        </div>
        <div className="w-[161px] h-[161px] mx-11 flex flex-col items-center justify-start">
          <h2 className="mb-4 font-semibold text-[18px]">Mapa do site</h2>
          <div className="font-thin text-[14px] flex flex-col">
            <a href="#">Destaque</a>
            <a href="#">Filmes</a>
            <a href="#">Séries</a>
            <a href="#">Minha lista</a>
          </div>
        </div>
        <div>
          <div className="w-full flex flex-col items-start mb-10">
            <p className="text-xl mb-4">Fale conosco</p>
            <p>
              <a
                href="mailto:aryamcont@gmail.com"
                className="text-[14px] font-thin flex items-center"
              >
                <CiMail size={16} className="mr-1" />
                aryamcont@gmail.com
              </a>
            </p>
          </div>
          <div className="w-full flex flex-col items-start">
            <p>Siga nas redes</p>
            <div className="flex space-x-4 mt-2">
              <a href="https://facebook.com">
                <img
                  src="/facebook-icon.png"
                  alt="Facebook"
                  className="w-6 h-6"
                />
              </a>
              <a href="https://instagram.com">
                <img
                  src="/instagram-icon.png"
                  alt="Instagram"
                  className="w-6 h-6"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
