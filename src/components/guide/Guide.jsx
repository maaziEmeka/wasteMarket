import React from "react";
import guide from "../../assets/images/guide/guide.png";
import earn from "../../assets/images/illustration/earn.svg";
import pack from "../../assets/images/illustration/pack.svg"
import save from "../../assets/images/illustration/save.svg"

export default function Guide() {
  return (
    <>
      <div id="guide" className="min-h-screen py-20 px-6 md:px-10  bg-[#f1fff1]">
        <div className="mx-auto max-w-[1440px] grid gap-6  xl:grid-cols-2 items-start">
          <img
            src={guide}
            alt="women-using-mobile"
            className=" order-last xl:order-none self-center "
          />
          <div className="guide-card ">
            <h2 className="title mb-9 text-center font-bold text-3xl  sm:text-5xl font-['Open_Sans'] text-[#255f23]">
              How it Works
            </h2>

            <div class="container flex items-start p-3 ">
              <span className="block bg-[#00A369] text-white text-center font-extrabold text-xl py-1 px-4 rounded mr-4">
                1
              </span>
              <div>
                <h3 className=" font-extrabold text-xl md:text-2xl text-black font-['Open_Sans'] mb-6">
                  Create an account to make and see offers on WasteMarket.
                </h3>
                <p className="my-8 description font-light text-xl  md:text-2xl  ">
                  To create an account simply use the get started button, verify
                  your account through email to activate it .
                </p>
              </div>
            </div>

            <div class="container flex items-start p-3 ">
              <span className="block bg-[#00A369] text-white text-center font-extrabold text-xl py-1 px-4 rounded mr-4">
                2
              </span>
              <div>
                <h3 className=" font-extrabold text-xl md:text-2xl text-black font-['Open_Sans'] mb-6">
                  Add your Products to your Store.
                </h3>
                <p className="my-8 description font-light text-xl  md:text-2xl  ">
                  Create a product catalog by adding products, including
                  descriptions, prices, images and other relevant details such
                  as shipping.
                </p>
              </div>
            </div>

            <div class="container flex items-start p-3 ">
              <span className="block bg-[#00A369] text-white text-center font-extrabold text-xl py-1 px-4 rounded mr-4">
                3
              </span>
              <div>
                <h3 className=" font-extrabold text-xl md:text-2xl text-black font-['Open_Sans'] mb-6">
                  Set Payment and Shipping Options.
                </h3>
                <p className="my-8 description font-light text-xl  md:text-2xl  ">
                  Configure payments gateways such as bank transfers to accept
                  payments from customers including shipping carriers rates and
                  delivery times to ensure smooth order fulfilment. .
                </p>
              </div>
            </div>
            <div class="container flex items-start p-3 ">
              <span className="block bg-[#00A369] text-white text-center font-extrabold text-xl py-1 px-4 rounded mr-4">
                4
              </span>
              <div>
                <h3 className=" font-extrabold text-xl md:text-2xl text-black font-['Open_Sans'] mb-6">
                  List and Promote your Products.
                </h3>
                <p className="my-8 description font-light text-xl  md:text-2xl  ">
                  List your products on the platform , making sure they are
                  accurately categorized and easily searchable, to promote your
                  products and drive sales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="  bg-[#266024] px-6 md:px-10 ">
        <div className="  max-w-[1440px] m-auto  min-h-screen py-10 flex flex-col justify-center lg:justify-end gap-20 ">
          <h1 className="why lg:text-5xl md:text-4xl  sm:text-3xl text-xl font-bold text-center text-white font-['Open_Sans'] ">
            Why trade on WasteMarket ?
          </h1>
          <div className="container mx-auto grid lg:grid-cols-[repeat(auto-fit,minmax(22rem,1fr))] gap-10 ">
            <div className="card  flex flex-col gap-5 items-center rounded-3xl  bg-[#f1fff1] text-center xl:py-32 lg:py-16 py-8 md:px-4 px-4 ">
              <img
                src={earn}
                alt="hand recieving coins"
                className="rounded-xl"
              />
              <h3 className='text-2xl lg:text-3xl font-extrabold font-["Open_Sans"] text-[#266024]   '>
                Earn while keeping your environment clean.
              </h3>
              <p className="description font-semibold text-xl sm:text-2xl   text-[#333333]  font-['Open_Sans'] ">
                Save the cost of your hygience by trading waste materials
                instead of the disposing them you free your environment from
                contamination and get paid for it.
              </p>
            </div>

            <div className="card  flex flex-col gap-5 items-center rounded-3xl  bg-[#f1fff1] text-center xl:py-32 lg:py-16 py-8 md:px-4 px-4 ">
              <img
                src={pack}
                alt="hand recieving coins"
                className="rounded-xl"
              />
              <h3 className='text-2xl lg:text-3xl font-extrabold font-["Open_Sans"] text-[#266024]   '>
                Purchase raw materials at nearly zero cost.
              </h3>
              <p className="description font-semibold text-xl sm:text-2xl   text-[#333333]  font-['Open_Sans'] flex-1">
                Source your raw materials at a fraction of a cost,save the time,
                energy and money required to obtain the raw materials for
                production.
              </p>
            </div>

            <div className="card  flex flex-col gap-5 items-center rounded-3xl  bg-[#f1fff1] text-center xl:py-32 lg:py-16 py-8 md:px-4 px-4 ">
              <img
                src={save}
                alt="hand recieving coins"
                className="rounded-xl"
              />
              <h3 className='text-2xl lg:text-3xl font-extrabold font-["Open_Sans"] text-[#266024]   '>
                Save the cost of waste disposal.
              </h3>
              <p className="description font-semibold text-xl sm:text-2xl   text-[#333333]  font-['Open_Sans'] flex-1 ">
                Keep a clean and healthy, enviroment and earn while at it, save
                the cost of disposing waste.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
