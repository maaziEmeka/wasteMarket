import React, { useState } from 'react'
import { Link } from 'react-scroll';

export default function Faqs() {
    const [showAnswer1,setshowAnswer1]= useState(false)
     const [showAnswer2, setshowAnswer2] = useState(false);
     const [showAnswer3, setshowAnswer3] = useState(false);
      const [showAnswer4, setshowAnswer4] = useState(false);
      const [showAnswer5, setshowAnswer5] = useState(false);
      const [showAnswer6, setshowAnswer6] = useState(false);
      const [showAnswer7, setshowAnswer7] = useState(false);
      const [showAnswer8, setshowAnswer8] = useState(false);
   
  
  return (
    <>
      <div id="faqs" className=" px-6 md:px-10 min-h-screen py-20">
        <div className="section max-w-[1440px]  mx-auto">
          <h2 className="title font-bold text-3xl md:text-5xl  text-[#255f23] text-center">
            Frequently Asked Questions.
          </h2>

          <div className="container py-10 mx-auto  flex flex-col lg:flex-row justify-between gap-10">
            <div className=" grid gap-10 lg:basis-[50%]">
              <div className="card flex items-center flex-wrap  py-8 px-5 gap-5 rounded-xl bg-[#f1fff1]">
                <h3 className=' text-base md:text-2xl basis-[80%]  font-extrabold font-["Open_Sans"] mr-auto'>
                  What is Waste Market ?
                </h3>
                <span
                  onClick={() => setshowAnswer1(!showAnswer1)}
                  
                  className="cursor-pointer sm:text-5xl text-3xl  font-semibold text-[#00A36A]"
                >
                  {showAnswer1 ? <span>-</span> : <span>+</span>}
                </span>
                {showAnswer1 && (
                  <p className="description md:text-2xl text-lg  text-black flex-100% transition-all duration-200 font-['Open_Sans']">
                    WasteMarket is an online platform for trading your waste
                    materials you intend disposing , WasteMarket provides a
                    means of regaining value from obsolete private property.{" "}
                    <Link to={"guide"} smooth={true} duration={500} className="cursor-pointer text-[#00A36A] font-medium">
                      Learn More.
                    </Link>
                  </p>
                )}
              </div>

              <div className="card flex items-center flex-wrap  py-8 px-5 gap-5 rounded-xl bg-[#f1fff1]">
                <h3 className=' text-base md:text-2xl basis-[80%]  font-extrabold font-["Open_Sans"] mr-auto'>
                  What types of waste can I trade on this platform ?
                </h3>
                <span
                  onClick={() => setshowAnswer2(!showAnswer2)}
                  
                  className="cursor-pointer sm:text-5xl text-3xl  font-semibold text-[#00A36A]"
                >
                  {showAnswer2 ? <span>-</span> : <span>+</span>}
                </span>
                {showAnswer2 && (
                  <p className="description md:text-2xl text-lg  text-black flex-100% transition-all duration-200 font-['Open_Sans']">
                    Our platform allows you to trade various types of waste,
                    including recyclable materials, organic waste, and hazardous
                    waste. Please check our acceptable materials list for more
                    information..{" "}
                    <Link to={"guide"} smooth={true} duration={500} className="cursor-pointer text-[#00A36A] font-medium">
                      Learn More.
                    </Link>
                  </p>
                )}
              </div>

              <div className="card flex items-center flex-wrap  py-8 px-5 gap-5 rounded-xl bg-[#f1fff1]">
                <h3 className=' text-base md:text-2xl basis-[80%]  font-extrabold font-["Open_Sans"] mr-auto'>
                  How do I create an account on this platform ?
                </h3>
                <span
                  onClick={() => setshowAnswer3(!showAnswer3)}
                  
                  className="cursor-pointer sm:text-5xl text-3xl  font-semibold text-[#00A36A]"
                >
                  {showAnswer3 ? <span>-</span> : <span>+</span>}
                </span>
                {showAnswer3 && (
                  <p className="description md:text-2xl text-lg  text-black flex-100% transition-all duration-200 font-['Open_Sans']">
                    Creating an account is easy! Simply click on the "Get
                    Started" button at the left corner of our website, fill out
                    the registration form, and verify your email address. You
                    can then log in to your account and start trading waste.{" "}
                    <Link to={"guide"} smooth={true} duration={500} className="cursor-pointer text-[#00A36A] font-medium">
                      Learn More.
                    </Link>
                  </p>
                )}
              </div>

              <div className="card flex items-center flex-wrap  py-8 px-5 gap-5 rounded-xl bg-[#f1fff1]">
                <h3 className=' text-base md:text-2xl basis-[80%]  font-extrabold font-["Open_Sans"] mr-auto'>
                  What is the process for buying and selling waste on this
                  platform?
                </h3>
                <span
                  onClick={() => setshowAnswer4(!showAnswer4)}
                  
                  className="cursor-pointer sm:text-5xl text-3xl  font-semibold text-[#00A36A]"
                >
                  {showAnswer4 ? <span>-</span> : <span>+</span>}
                </span>
                {showAnswer4 && (
                  <p className="description md:text-2xl text-lg  text-black flex-100% transition-all duration-200 font-['Open_Sans']">
                    Our platform connects buyers and sellers of waste through a
                    simple and secure process. Buyers can browse available waste
                    listings, place an order, and negotiate prices with sellers.
                    Sellers can list their waste, receive orders, and arrange
                    for pickup or delivery. We provide a secure payment system
                    to ensure a smooth transaction.
                    <Link to={"guide"} smooth={true} duration={500} className="cursor-pointer text-[#00A36A] font-medium">
                      Learn More.
                    </Link>
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-10   lg:basis-[50%]">
              <div className="card flex items-center flex-wrap  py-8 px-5 gap-5 rounded-xl bg-[#f1fff1]">
                <h3 className=' text-base md:text-2xl basis-[80%]  font-extrabold font-["Open_Sans"] mr-auto'>
                  How do I ensure the quality of the waste I'm buying or
                  selling?
                </h3>
                <span
                  onClick={() => setshowAnswer5(!showAnswer5)}
                  
                  className="cursor-pointer sm:text-5xl text-3xl  font-semibold text-[#00A36A]"
                >
                  {showAnswer5 ? <span>-</span> : <span>+</span>}
                </span>
                {showAnswer5 && (
                  <p className="description md:text-2xl text-lg  text-black flex-100% transition-all duration-200 font-['Open_Sans']">
                    We recommend that buyers and sellers communicate clearly
                    about the waste quality, quantity, and any specific
                    requirements. You can also check our quality guidelines for
                    more information.
                    <Link to={"guide"} smooth={true} duration={500} className="cursor-pointer text-[#00A36A] font-medium">
                      Learn More.
                    </Link>
                  </p>
                )}
              </div>

              <div className="card flex items-center flex-wrap  py-8 px-5 gap-5 rounded-xl bg-[#f1fff1]">
                <h3 className=' text-base md:text-2xl basis-[80%]  font-extrabold font-["Open_Sans"] mr-auto'>
                  What are the payment terms for buying and selling waste on
                  this platform ?
                </h3>
                <span
                  onClick={() => setshowAnswer6(!showAnswer6)}
                  
                  className="cursor-pointer sm:text-5xl text-3xl  font-semibold text-[#00A36A]"
                >
                  {showAnswer6 ? <span>-</span> : <span>+</span>}
                </span>
                {showAnswer6 && (
                  <p className="description md:text-2xl text-lg  text-black flex-100% transition-all duration-200 font-['Open_Sans']">
                    Our platform offers a secure payment system that protects
                    both buyers and sellers. Payment terms vary depending on the
                    type of waste and the agreement between the buyer and
                    seller. Please check our payment terms for more information.
                    <Link to={"guide"} smooth={true} duration={500} className="cursor-pointer text-[#00A36A] font-medium">
                      Learn More.
                    </Link>
                  </p>
                )}
              </div>

              <div className="card flex items-center flex-wrap  py-8 px-5 gap-5 rounded-xl bg-[#f1fff1]">
                <h3 className=' text-base md:text-2xl basis-[80%]  font-extrabold font-["Open_Sans"] mr-auto'>
                  How do I contact customer support if I have an issue with my
                  transaction ?
                </h3>
                <span
                  onClick={() => setshowAnswer7(!showAnswer7)}
                  
                  className="cursor-pointer sm:text-5xl text-3xl  font-semibold text-[#00A36A]"
                >
                  {showAnswer7 ? <span>-</span> : <span>+</span>}
                </span>
                {showAnswer7 && (
                  <p className="description md:text-2xl text-lg  text-black flex-100% transition-all duration-200 font-['Open_Sans']">
                    Our customer support team is available to help you with any
                    issues or concerns. You can contact us through our live
                    chat, email support@kode10x.com
                    <Link to={"guide"} smooth={true} duration={500} className="cursor-pointer text-[#00A36A] font-medium">
                      Learn More.
                    </Link>
                  </p>
                )}
              </div>

              <div className="card flex items-center flex-wrap  py-8 px-5 gap-5 rounded-xl bg-[#f1fff1]">
                <h3 className=' text-base md:text-2xl basis-[80%]  font-extrabold font-["Open_Sans"] mr-auto'>
                  Is my personal and payment information secure on this
                  platform? 
                </h3>
                <span
                  onClick={() => setshowAnswer8(!showAnswer8)}
                  
                  className="cursor-pointer sm:text-5xl text-3xl  font-semibold text-[#00A36A]"
                >
                  {showAnswer8 ? <span>-</span> : <span>+</span>}
                </span>
                {showAnswer8 && (
                  <p className="description md:text-2xl text-lg  text-black flex-100% transition-all duration-200 font-['Open_Sans']">
                    Yes, our platform takes the security of your personal and
                    payment information very seriously. We use industry-standard
                    encryption and secure servers to protect your data. Please
                    check our privacy policy for more information.
                    <Link to={"guide"} smooth={true} duration={500} className="cursor-pointer text-[#00A36A] font-medium">
                      Learn More.
                    </Link>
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
