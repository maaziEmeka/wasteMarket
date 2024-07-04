import React from 'react'
import  logo from "../../assets/images/logo/logo.svg"
import { FaFacebook } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { RiInstagramFill } from "react-icons/ri";
import { FaLinkedin } from "react-icons/fa";
import { Link } from 'react-scroll';

export default function footer() {
  return (
    <>
      <footer id="footer" className="bg-[#f2f2f2] px-6 md:px-10 py-20  ">
        <div className="flex flex-col lg:flex-row justify-between gap-5  max-w-[1440px] mx-auto">
          <Link to={"hero"} smooth={true} duration={500} className="cursor-pointer flex-1">
            <img src={logo} alt="WasteMarket" />
          </Link>

          <nav className="flex flex-col lg:flex-row gap-10  lg:gap-20">
            <ul className="p-0 list-none flex flex-col gap-5">
              <div className="text-2xl font-bold text-[#245E22] font-['Open_Sans']">
                Quick Links
              </div>
              <li className="md:text-xl  text-[#245E22;]  text-lg   ">
                <Link to={"about"} className='cursor-pointer' duration={500} smooth={true}>About</Link>
              </li>
              <li className="md:text-xl  text-[#245E22;]   text-lg">
                <Link to={"guide"} className='cursor-pointer' duration={500} smooth={true}>Guide</Link>
              </li>
              <li className="md:text-xl  text-[#245E22;]   text-lg">
                <Link to={"faqs"} duration={500} className='cursor-pointer' smooth={true}>FAQs</Link>
              </li>
              <li className="md:text-xl  text-[#245E22;]   text-lg">
                <Link to={"contact"} duration={500} className='cursor-pointer' smooth={true}>Contact</Link>
              </li>
            </ul>
            <ul className="p-0 list-none flex flex-col gap-5">
              <div className="text-2xl font-bold text-[#245E22] font-['Open_Sans']">
                Our Services
              </div>
              <li className="md:text-xl  text-[#245E22;]  text-lg   ">
                <Link to={"hero"} className="cursor-pointer" duration={500} smooth={true}>WasteMarket</Link>
              </li>
              <li className="md:text-xl  text-[#245E22;]   text-lg">
                <Link to={"#"} className="cursor-pointer" duration={500} smooth={true}>Recycling</Link>
              </li>
              <li className="md:text-xl  text-[#245E22;]   text-lg">
                <Link to={"#"} className="cursor-pointer" duration={500} smooth={true}>E-Cleanup</Link>
              </li>
              <li className="md:text-xl text-[#245E22;]    text-lg">
                <Link to={"#"} className="cursor-pointer" duration={500} smooth={true}>Consultancy</Link>
              </li>
            </ul>

            <ul className="p-0 list-none  ">
              <div className="text-2xl mb-5 row-span-full font-bold text-[#245E22] font-['Open_Sans']">
                Socials
              </div>
              <li className="md:text-xl inline-block mr-5   text-[#245E22;]  text-lg">
                <Link to={"#"} className="cursor-pointer" duration={500} smooth={true}>
                  <FaFacebook />
                </Link>
              </li>
              <li className="md:text-xl inline-block mr-5 text-[#245E22;]   text-lg">
                <Link to={"#"} className="cursor-pointer" duration={500} smooth={true}>
                  <BsTwitterX />
                </Link>
              </li>
              <li className="md:text-xl inline-block mr-5 text-[#245E22;]   text-lg">
                <Link to={"#"} className="cursor-pointer" duration={500} smooth={true}>
                  <RiInstagramFill />
                </Link>
              </li>
              <li className="md:text-xl inline-block mr-5 text-[#245E22;]   text-lg">
                <Link to={"#"} className="cursor-pointer" href="">
                  <FaLinkedin />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </>
  );
}
