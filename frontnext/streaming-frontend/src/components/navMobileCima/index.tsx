"use client";
import Link from "next/link";
import { Notification } from "./notification";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const navItems = [
    { link: "Destaques", path: "/" },
    { link: "Minha lista", path: "minha-lista" },
    { link: "Filmes", path: "filmes" },
    { link: "Series", path: "series" },
    { link: "Noticias", path: "noticias" },
    { link: "Documentários", path: "documentarios" },
    { link: "Em breve", path: "em-breve" },
    { link: "Conheça o mãos tagarelas", path: "conheca-o-maos-tagarelas" }
  ];

  const pathname = usePathname();
  const [currentPath, setCurrentPath] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (pathname === '/') {
      setCurrentPath('/');
    } else {
      setCurrentPath(pathname.replace('/', ""));
    }
  }, [pathname]);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav>
      <div
        className={` w-full text-white py-2 px-4 flex justify-between items-center laptop:hidden`}
      >
        <Link href="/">
          <img src={"/logo.png"} alt="Logo" className="h-[55px]" />
        </Link>

        <div className="flex items-center space-x-2">
          <Notification />

          <div>
            <div className="mobile:flex lg:hidden relative z-50">
              <button onClick={toggleMenu} className="focus:outline-none">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d={
                      menuOpen
                        ? "M6 18L18 6M6 6l12 12"
                        : "M4 6h16M4 12h16m-7 6h7"
                    }
                  ></path>
                </svg>
              </button>
            </div>
          </div>

          <div
            className={`xl:hidden fixed top-0 left-0 w-full justify-center bg-black transform transition-transform ${
              menuOpen ? "translate-x-0" : "translate-x-full"
            } z-40`}
          >
            <div className="flex justify-end p-4">
              <button onClick={toggleMenu} className="focus:outline-none z-50">
              </button>
            </div>
            <ul className="space-y-5 px-5 py-3 flex flex-col items-center z-50">
              {navItems.map(({ link, path }) => (
                <li key={link}>
                  <Link
                    href={path}
                    onClick={() => setMenuOpen(false)}
                    className={`block text-p2 text-white hover:text-yellow ${
                      currentPath === path ? "text-yellow" : "text-white"
                    }`}
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
