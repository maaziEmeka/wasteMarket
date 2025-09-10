import { useState } from "react";
import logo from "../../assets/images/logo/logo.svg";
import { Link } from "react-router-dom";
import { ImMenu } from "react-icons/im";
import { GrClose } from "react-icons/gr";
import {Link as Links} from "react-scroll";

import MobileNav from "./MobileNav";
  

const Header = () => {
  const [showMenu, setshowMenu] = useState(false);
  const handleMenu = () => setshowMenu(!showMenu);
  return (
    <>
      <header
        id="header"
        className="bg-[#f2f2f2] shadow z-10  fixed w-full   px-6 md:px-10 py-3  "
      >
        <div className="flex flex-wrap items-center max-w-[1440px] mx-auto">
          <Links to={"hero"} smooth={true} duration={500} className="flex-grow flex-shrink-0">
            <img src={logo} alt="WasteMarket" />
          </Links>

          <nav className="hidden lg:block">
            <ul className=" p-0 list-none  ">
              <li className="inline-block mx-6 text-lg   ">
                <Links 
                  to="about"
                  smooth={true}
                  spy={true}
                  duration={500}
                  // offset={-15}
                  activeClass={"nav-links"}
                  className="cursor-pointer"
                >
                  About
                </Links>
              </li>
              <li className="inline-block mx-6 text-lg">
                <Links
                  to="services"
                  smooth={true}
                  spy={true}
                  duration={500}
                  // offset={-50}
                  activeClass={"nav-links"}
                  className="cursor-pointer"
                >
                  Services
                </Links>
              </li>
              <li className="inline-block mx-6 text-lg">
                <Links
                  to="faqs"
                  smooth={true}
                  spy={true}
                  duration={500}
                  // offset={-50}
                  activeClass={"nav-links"}
                  className="cursor-pointer"
                >
                  FAQs
                </Links>
              </li>
              <li className="inline-block mx-6 text-lg">
                <Links
                  to="contact"
                  smooth={true}
                  spy={true}
                  duration={500}
                  // offset={-50}
                  activeClass={"nav-links"}
                  className="cursor-pointer"
                >
                  Contact
                </Links>
              </li>
              <li className="inline-block mx-6 text-lg">
                <Links
                  to="guide"
                  smooth={true}
                  spy={true}
                  duration={500}
                  // offset={-20}
                  activeClass={"nav-links"}
                className="cursor-pointer"
                >
                  Guide
                </Links>
              </li>
            </ul>
          </nav>

          <span className="lg:pl-20">
            <Link
              to={"login"}
              className="text-center hidden shadow-md hover:bg-[#00c17d]  font-medium lg:inline-block p-[10px] rounded-full w-[120px] h-[39] bg-[#00A36A] text-white"
            >
              Login
            </Link>
            <span
              onClick={handleMenu}
              className="lg:hidden text-3xl cursor-pointer"
            >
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
