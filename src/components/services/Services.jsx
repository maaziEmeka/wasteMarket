import React from 'react'
import metals from "../../assets/images/services/metals.png"
import plastics from "../../assets/images/services/plastics.png";
import furniture from "../../assets/images/services/furniture.png";
import textile from "../../assets/images/services/textiles.png";
import appliance from "../../assets/images/services/appliance.png";
import hardware from "../../assets/images/services/hardware.png";
import { Link as Links } from 'react-scroll';
import { Link } from 'react-router-dom';


const Services = () => {
  return (
    <>
      <div id="services" className=" px-6 md:px-10 min-h-screen py-20">
        <div className="section max-w-[1440px]  mx-auto">
          <h2 className="title font-bold text-2xl md:text-4xl text-[#245E22] text-center">
            E-commerce platform for trading managed waste materials
          </h2>
          <p className="clas font-['Open_Sans'] text-xl sm:text-2xl text-center my-5">
            Below is a curated list of waste materials you can trade on
            WasteMarket
          </p>
          <div className="container py-10 mx-auto  grid md:grid-cols-[repeat(auto-fill,minmax(22rem,1fr))] justify-center gap-10">
            <div className="card flex flex-col py-8 px-5 gap-5 rounded-xl shadow-lg">
              <img src={metals} alt="scrap metals" className=" rounded-xl" />
              <h3 className=' text-2xl font-extrabold font-["Open_Sans"]'>
                METALS
              </h3>
              <p className="description text-lg text-[#565353] flex-1">
                These include but not limited to aluminium, copper, lead,
                nickel, tin, zinc, as well as all kinds of metals containers ..{" "}
                <Links to="guide" smooth={true} duration={500} className="cursor-pointer text-[#00A36A] font-medium ">
                  Learn More
                </Links>
              </p>
              <Link to={"signup"}
                href="http://"
                className="p-3 text-center text-white text-lg font-semibold bg-[#00A36A] rounded-xl"
              >
                Trade Now
              </Link>
            </div>
            <div className="card flex flex-col py-8 px-5 gap-5 rounded-xl shadow-lg">
              <img src={plastics} alt="scrap metals" className=" rounded-xl" />
              <h3 className=' text-2xl font-extrabold font-["Open_Sans"]'>
                PLASTICS
              </h3>
              <p className="description text-lg text-[#565353] flex-1">
                Any form  plastic that you may call rubbish might just be a
                cashback waiting to be earned ..
                <Links to="guide" smooth={true} duration={500} className="cursor-pointer text-[#00A36A] font-medium ">
                  Learn More
                </Links>
              </p>
              <Link to={"signup"} 
                href="http://"
                className="p-3 text-center text-white text-lg font-semibold bg-[#00A36A] rounded-xl"
              >
                Trade Now
              </Link>
            </div>
            <div className="card flex flex-col py-8 px-5 gap-5 rounded-xl shadow-lg">
              <img src={furniture} alt="scrap metals" className=" rounded-xl" />
              <h3 className=' text-2xl font-extrabold font-["Open_Sans"]'>
                FURNITURE
              </h3>
              <p className="description text-lg text-[#565353] flex-1">
                Resell any piece of furniture thats redundant or obsolete make
                the best out of your property..{" "}
                <Links to="guide" smooth={true} duration={500} className="cursor-pointer text-[#00A36A] font-medium ">
                  Learn More
                </Links>
              </p>
              <Link to={"signup"} 
                href="http://"
                className="p-3 text-center text-white text-lg font-semibold bg-[#00A36A] rounded-xl"
              >
                Trade Now
              </Link>
            </div>
            <div className="card flex flex-col py-8 px-5 gap-5 rounded-xl shadow-lg">
              <img src={textile} alt="scrap metals" className=" rounded-xl" />
              <h3 className=' text-2xl font-extrabold font-["Open_Sans"]'>
                TEXTILES
              </h3>
              <p className="description text-lg text-[#565353] flex-1">
                You certainly have clothes that you have outgrown or has gone
                out of fashion , cash-in on them and update your style..{" "}
                <Links to="guide" smooth={true} duration={500} className="cursor-pointer text-[#00A36A] font-medium ">
                  Learn More
                </Links>
              </p>
              <Link to="signup" 
                href="http://"
                className="p-3 text-center text-white text-lg font-semibold bg-[#00A36A] rounded-xl"
              >
                Trade Now
              </Link>
            </div>
            <div className="card flex flex-col py-8 px-5 gap-5 rounded-xl shadow-lg">
              <img src={appliance} alt="scrap metals" className=" rounded-xl" />
              <h3 className=' text-2xl font-extrabold font-["Open_Sans"]'>
                APPLIANCES
              </h3>
              <p className="description text-lg text-[#565353] flex-1">
                That hit to start appliance might just require a change, cash in
                on it and get the latest tech out there..{" "}
                <Links to="guide" smooth={true} duration={500} className="cursor-pointer text-[#00A36A] font-medium ">
                  Learn More
                </Links>
              </p>
              <Link to={"signup"} 
                href="http://"
                className="p-3 text-center text-white text-lg font-semibold bg-[#00A36A] rounded-xl"
              >
                Trade Now
              </Link>
            </div>
            <div className="card flex flex-col py-8 px-5 gap-5 rounded-xl shadow-lg">
              <img src={hardware} alt="scrap metals" className=" rounded-xl" />
              <h3 className=' text-2xl font-extrabold font-["Open_Sans"]'>
                HARDWARE
              </h3>
              <p className="description text-lg text-[#565353] flex-1">
                For the tech gurus out there that obsolete hardware lying beside you might just
                be the code to run to get  a new tech  ..{" "}
                <Links to="guide" smooth={true} duration={500} className="cursor-pointer text-[#00A36A] font-medium ">
                  Learn More
                </Links>
              </p>
              <Link to={"signup"} 
                href="http://"
                className="p-3 text-center text-white text-lg font-semibold bg-[#00A36A] rounded-xl"
              >
              Trade Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Services