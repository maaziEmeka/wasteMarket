import React from 'react'
import metals from "../../assets/images/services/metals.png"

const Services = () => {
  return (
    <>
      <div className=" px-6 md:px-10 min-h-screen py-20">
        <div className="section max-w-[1440px]  mx-auto">
          <h2 className="title font-bold text-2xl md:text-4xl text-[#245E22] text-center">
            E-commerce platform for trading managed waste materials
          </h2>
          <p className="clas font-['Open_Sans'] text-xl sm:text-2xl text-center my-5">
            Below is a curated list of waste materials you can trade on
            WasteMarket
          </p>
          <div className="container py-10 mx-auto  grid md:grid-cols-[repeat(auto-fill,minmax(22rem,1fr))] justify-center gap-5">
            <div className="card flex flex-col py-8 px-5 gap-5 rounded-xl shadow-lg">
              <img src={metals} alt="scrap metals" className=" rounded-xl" />
              <h3 className=' text-2xl font-extrabold font-["Open_Sans"]'>
                METALS
              </h3>
              <p className="description text-lg text-[#565353]">
                These include but not limited to aluminium, copper, lead,
                nickel, tin, zinc, as well as all kinds of metals containers ..{" "}
                <a href="" className="text-[#00A36A] font-medium ">
                  Learn More
                </a>
              </p>
              <a href="http://" className="p-3 text-center text-white text-lg font-semibold bg-[#00A36A] rounded-xl">
                Trade Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Services