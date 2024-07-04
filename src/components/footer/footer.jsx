import React from 'react'
import  logo from "../../assets/images/logo/logo.svg"
import { FaFacebook } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { RiInstagramFill } from "react-icons/ri";
import { FaLinkedin } from "react-icons/fa";

export default function footer() {
  return (
    <>
      <footer id="footer" className="bg-[#f2f2f2] px-6 md:px-10 py-20  ">
        <div className="flex flex-col lg:flex-row justify-between gap-5  max-w-[1440px] mx-auto">
          <a href="" className=" flex-1">
            <img src={logo} alt="WasteMarket" />
          </a>

          <nav className="flex flex-col lg:flex-row gap-10  lg:gap-20">
            <ul className="p-0 list-none flex flex-col gap-5">
              <div className="text-2xl font-bold text-[#245E22] font-['Open_Sans']">
                Quick Links
              </div>
              <li className="md:text-xl  text-[#245E22;]  text-lg   ">
                <a href="">About</a>
              </li>
              <li className="md:text-xl  text-[#245E22;]   text-lg">
                <a href="">Guide</a>
              </li>
              <li className="md:text-xl  text-[#245E22;]   text-lg">
                <a href="">FAQs</a>
              </li>
              <li className="md:text-xl  text-[#245E22;]   text-lg">
                <a href="">Contact</a>
              </li>
            </ul>
            <ul className="p-0 list-none flex flex-col gap-5">
              <div className="text-2xl font-bold text-[#245E22] font-['Open_Sans']">
                Our Services
              </div>
              <li className="md:text-xl  text-[#245E22;]  text-lg   ">
                <a href="">WasteMarket</a>
              </li>
              <li className="md:text-xl  text-[#245E22;]   text-lg">
                <a href="">Recycling</a>
              </li>
              <li className="md:text-xl  text-[#245E22;]   text-lg">
                <a href="">E-Cleanup</a>
              </li>
              <li className="md:text-xl text-[#245E22;]    text-lg">
                <a href="">Consultancy</a>
              </li>
            </ul>

            <ul className="p-0 list-none  ">
              <div className="text-2xl mb-5 row-span-full font-bold text-[#245E22] font-['Open_Sans']">
                Socials
              </div>
              <li className="md:text-xl inline-block mr-5   text-[#245E22;]  text-lg">
                <a href="">
                  <FaFacebook />
                </a>
              </li>
              <li className="md:text-xl inline-block mr-5 text-[#245E22;]   text-lg">
                <a href="">
                  <BsTwitterX />
                </a>
              </li>
              <li className="md:text-xl inline-block mr-5 text-[#245E22;]   text-lg">
                <a href="">
                  <RiInstagramFill />
                </a>
              </li>
              <li className="md:text-xl inline-block mr-5 text-[#245E22;]   text-lg">
                <a href="">
                  <FaLinkedin />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </>
  );
}
