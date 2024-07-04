import React from 'react'
import { FaLocationDot } from "react-icons/fa6";
import { LuMail } from "react-icons/lu";
import { FiPhone } from "react-icons/fi";

export default function Contact() {
  return (
    <>
      <div id="contact" className="  bg-[#266024] px-6 md:px-10 rounded-tl-3xl rounded-tr-3xl">
        <div className="  max-w-[1440px] m-auto  min-h-screen py-20 flex flex-col justify-between  ">
          <h1 className="why lg:text-5xl md:text-4xl  sm:text-3xl text-xl font-bold text-center text-white font-['Open_Sans'] ">
            Connect with us to initiate B2B or B2C setups.
          </h1>
          <div className="container py-10 mx-auto  flex flex-col lg:flex-row gap-20  justify-between">
            <div className="card basis-[40%] flex flex-col    gap-10 ">
              <h3 className=' text-base md:text-2xl lg:text-4xl underline text-white font-bold font-["Open_Sans"] mr-auto'>
                Leave a Message
              </h3>
              <p className="description md:text-2xl text-lg  text-white   font-['Open_Sans']">
                Leave us a message and we will get back to you in no time, or
                visit our office we are open 5 days a week.
              </p>
              <div className="icon grid   grid-cols-[auto,minmax(0,1fr)] gap-y-12 gap-x-5 items-center ">
                <span className=" md:text-5xl text-lg  text-white  ">
                  <FaLocationDot />
                </span>
                <div className=" md:text-2xl text-lg  text-white  font-['Open_Sans']">
                  278 , Old Ojo road, Agboju, Lagos, Nigeria.
                </div>
                <span className=" md:text-5xl text-lg  text-white  ">
                  <LuMail />
                </span>
                <div className=" md:text-2xl text-lg  text-white  font-['Open_Sans']">
                  admin@kode10x.com.
                </div>
                <span className=" md:text-5xl text-lg  text-white  ">
                  <FiPhone />{" "}
                </span>
                <div className=" md:text-2xl text-lg  text-white  font-['Open_Sans']">
                  (+234) 9133589306, 08125974292.
                </div>
              </div>
            </div>

            <form className="card  max-w-lg flex-1 md:self-auto sm:self-center grid grid-cols-1 auto-rows-[4rem] gap-y-5 md:p-10 p-8  bg-white rounded-2xl ">
              <input
                className="border text-2xl outline-none border-[#c7dfc7] bg-[#f1fff1] rounded-md p-5 placeholder:text-3xl placeholder:text-[rgba(128, 128, 128, 0.5)]"
                type="text"
                placeholder="Name"
              />
              <input
                className="border text-2xl outline-none border-[#c7dfc7] bg-[#f1fff1] rounded-md p-5 placeholder:text-3xl placeholder:text-[rgba(128, 128, 128, 0.5)]"
                type="text"
                placeholder="Email"
              />
              <textarea
                className="border text-2xl outline-none row-span-3 resize-none border-[#c7dfc7] bg-[#f1fff1] rounded-md p-5 placeholder:text-3xl placeholder:text-[rgba(128, 128, 128, 0.5)]"
                type="text"
                placeholder="Message"
              />
              <button
                className="bg-[#00A36A] text-center justify-self-start rounded-md px-12 py-3 text-3xl text-white"
                type="submit"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
