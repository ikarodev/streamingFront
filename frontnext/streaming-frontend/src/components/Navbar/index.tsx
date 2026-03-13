'use client'
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation'
import { Search } from './search';
import { Notification } from './notification';
import { Profile } from './profile';
import SearchBar from './searchBar';
import NotificationList from './notificationAlert';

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
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  useEffect(() => {
    if (pathname === '/') {
      setCurrentPath('/');
    } else {
      setCurrentPath(pathname.replace('/', ""));
    }
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
  };

  const toggleNotification = () => {
    setNotificationOpen(!notificationOpen);
  };

  return (
    <nav className={`block fixed top-0 w-full z-50 text-white transition-colors duration-300 ${scrolled ? "bg-black" : "bg-transparent"}`}>
      <div className="mobile:hidden laptop:flex px-[30px] py-[20px] flex justify-between items-center">
        <div className="mobile:hidden lg:flex flex items-center space-x-6">
          <Link href="/" className='w-[100px] h-[60px]'><img src={'/logo.png'} alt="Logo" /></Link>

          {/* Menu para telas grandes */}
          <ul className="lg:flex flex-wrap space-x-4">
            {navItems.map(({ link, path }) => (
              <li key={link}>
                <Link
                  href={path}
                  className={`block lg:text-base text-white hover:text-yellow ${currentPath === path ? 'text-yellow' : 'text-white'}`}
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mobile:hidden lg:flex items-center gap-[10px] md:gap-[20px]">
          <div className={`${searchOpen ? 'block' : 'hidden'}`}>
            <SearchBar onClose={toggleSearch} />
          </div>
          <div className={`${searchOpen ? 'hidden' : 'block'}`} onClick={toggleSearch}>
            <Search />
          </div>
          <div onClick={toggleNotification} className='cursor-pointer'>
            <Notification />
          </div>
          <div className={`${notificationOpen ? 'block' : 'hidden'} absolute top-16 right-10`}>
            <NotificationList /> 
          </div>
          <Profile />

          {/* Hamburger para mobile/tablet */}
          <div className="mobile:flex lg:hidden relative z-50">
            <button onClick={toggleMenu} className="focus:outline-none">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      <div className={`xl:hidden fixed top-0 w-full justify-center bg-black transform transition-transform ${menuOpen ? 'translate-x-0' : 'translate-x-full'} z-40`}>
        <div className="flex justify-end p-4">
          <button onClick={toggleMenu} className="focus:outline-none z-50">
          </button>
        </div>
        <ul className="space-y-5 px-5 py-3 flex flex-col items-center">
          {navItems.map(({ link, path }) => (
            <li key={link}>
              <Link
                href={path}
                onClick={() => setMenuOpen(false)}
                className={`block text-p2 text-white hover:text-yellow ${currentPath === path ? 'text-yellow' : 'text-white'}`}
              >
                {link}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;


export const NavBarConfig = () => {
  
  return (
    <nav className='w-full mobile:hidden lg:block'>
      <div className="flex justify-between py-[20px] items-center">
        <Link href="/" className='w-[100px] h-[60px]'><img src={'/logo.png'} alt="Logo" /></Link>
        <Profile />
      </div>
    </nav>
  )
}