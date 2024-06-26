import React, { useState } from 'react'

export default function Faqs() {
    const [showAnswer1,setshowAnswer1]= useState(false)
   
  
  return (
    <>
      <div className=" px-6 md:px-10 min-h-screen py-20">
        <div className="section max-w-[1440px]  mx-auto">
          <h2 className="title font-bold text-3xl md:text-5xl  text-[#255f23] text-center">
            Frequently Asked Questions.
          </h2>

          <div className="container py-10 mx-auto  flex flex-col lg:flex-row justify-between gap-10">
            <div className=" grid gap-10 lg:basis-[50%]">
              <div className="card flex items-center flex-wrap  py-8 px-5 gap-5 rounded-xl bg-[#f1fff1]">
                <h3 className=' text-base md:text-2xl basis-[70%]  font-extrabold font-["Open_Sans"] mr-auto'>
                  What is Waste Market ?
                </h3>
                <a
                  onClick={() => setshowAnswer1(!showAnswer1)}
                  href="http://"
                  className="sm:text-5xl text-3xl  font-semibold text-[#00A36A]"
                >
                  {showAnswer1 ? <span>-</span> : <span>+</span>}
                </a>
                {showAnswer1 && (
                  <p className="description md:text-2xl text-lg  text-black flex-100% transition-all duration-200 font-['Open_Sans']">
                    WasteMarket is an online platform for trading your waste
                    materials you intend disposing , WasteMarket provides a
                    means of regaining value from obsolete private property.{" "}
                    <a href="" className="text-[#00A36A] font-medium">
                      Learn More.
                    </a>
                  </p>
                )}
              </div>
            
            </div>
           
          </div>
        </div>
      </div>
    </>
  );
}
