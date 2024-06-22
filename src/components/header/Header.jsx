import { useState } from "react";
import logo from "../../assets/images/logo/logo.svg";
import { Link } from "react-router-dom";
import { ImMenu } from "react-icons/im";
import { GrClose } from "react-icons/gr";

import MobileNav from "./MobileNav";
  

const Header = () => {
  const [showMenu, setshowMenu] = useState(false);
  const handleMenu = () => setshowMenu(!showMenu);
  return (
    <>
      <header className="bg-[#f2f2f2] shadow z-10  fixed w-full   px-6 md:px-10 py-3  ">
        <div className="flex flex-wrap items-center max-w-[1440px] mx-auto">
          <a href="" className="flex-grow flex-shrink-0">
            <img src={logo} alt="WasteMarket" />
          </a>

          <nav className="hidden lg:block">
            <ul className=" p-0 list-none  ">
              <li className="inline-block mx-6 text-lg   ">
                <a href="">About</a>
              </li>
              <li className="inline-block mx-6 text-lg">
                <a href="">Services</a>
              </li>
              <li className="inline-block mx-6 text-lg">
                <a href="">Guide</a>
              </li>
              <li className="inline-block mx-6 text-lg">
                <a href="">FAQs</a>
              </li>
              <li className="inline-block mx-6 text-lg">
                <a href="">Contact</a>
              </li>
              
            </ul>
          </nav>

          <span className="lg:pl-20">
            <a
              className="text-center hidden shadow-md  font-medium lg:inline-block p-[10px] rounded-full w-[120px] h-[39] bg-[#00A36A] text-white"
              href=""
            >
              Login
            </a>
            <span onClick={handleMenu} className="lg:hidden text-3xl cursor-pointer">
              {showMenu ? <GrClose /> : <ImMenu />}
            </span>
          </span>

          {showMenu && <MobileNav />}
        </div>
      </header>
    </>
  );
};

export default Header;
