import { Link } from "react-router-dom";
import {Link as Links} from "react-scroll"

const Nav = () => {
  return (
    <>
      <div className=" flex-[100%] lg:hiddden transition-all duration-500 ">
        <nav className="">
          <ul className=" p-0 list-none  ">
            <li className=" my-8 text-lg   ">
              <Links to="about" smooth={true} spy={true} duration={500} activeClass="nav-links">About</Links>
            </li>
            <li className=" my-8 text-lg">
              <Links to="services" smooth={true} spy={true} duration={500} activeClass="nav-links">Services</Links>
            </li>
            <li className=" my-8 text-lg">
              <Links to="faqs" smooth={true} spy={true} duration={500} activeClass="nav-links">FAQs</Links>
            </li>
            <li className=" my-8 text-lg">
              <Links to="contact" smooth={true} spy={true} duration={500} activeClass="nav-links">Contact</Links>
            </li>
            <li className=" my-8 text-lg">
              <Links to="guide" smooth={true} spy={true} duration={500} activeClass="nav-links">Guide</Links>
            </li>
          </ul>
        </nav>
        <span className="flex gap-x-4 justify-between my-8 w-full">
          <Link to={"login"}
            className="text-center shadow-md flex-initial  font-medium inline-block p-[10px] rounded-full w-[120px] h-[39] bg-[#00A36A] text-white"
            href=""
          >
            Login
          </Link>
          <Link to={"signup"}
            className="text-center shadow-md flex-initial border border-solid border-[#00A36A] font-medium inline-block p-[10px] rounded-full w-[120px] h-[39] bg-white text-[#00A36A]"
            href=""
          >
            Sign Up
          </Link>
        </span>
      </div>
    </>
  );
};
export default Nav;
