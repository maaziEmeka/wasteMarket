import React from 'react'
import guide from  "../../assets/images/guide/guide.png"

export default function Guide() {
  return (
    <>
      <div className="min-h-screen py-20 px-6 md:px-10  bg-[#f1fff1]">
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
                  Add your  Products to your Store.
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
                  List your products on the platform , making sure they  are accurately
                  categorized  and  easily searchable, to promote your products 
                  and drive sales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
