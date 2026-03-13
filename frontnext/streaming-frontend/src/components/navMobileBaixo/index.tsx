"use client";

import { Profile } from "./profile";
import { Search } from "./search";
import { Home } from "./home";

const Navbar = () => {
  return (
    <nav>
      <div className="bg-black text-white py-2 px-4 flex justify-between items-center shadow-md laptop:hidden">
        <div>
          <Home />
          {/* <p className="text-white text-center">Inicio</p> */}
        </div>

        <div>
          <Search />
          {/* <p className="text-white text-center">Buscar</p> */}
        </div>

        <div>
          <Profile />
          {/* <p className="text-white text-center">HandsPlay</p> */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
