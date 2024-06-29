import React from 'react'
import logo from "../../assets/images/logo/logo.svg"

export default function Signup() {
  return (
    <>
      <div className="container min-w-full h-screen  grid place-items-center     bg-[#f1f1f1] ">
        <div className="signupcard w-[85%] sm:w-full max-w-lg  p-[30px]    shadow-md rounded-3xl bg-white flex flex-col gap-8  ">
          <div className="signupcard__header ">
            {" "}
            <a href="" className="">
              <img
                src={logo}
                className=" w-[60%]  sm:w-auto"
                alt="WasteMarket"
              />
            </a>
          </div>
          <form className="grid grid-cols-1 gap-3 sm:gap-8">
            <div className="signupcard__body__title text-2xl sm:text-4xl font-semibold">
              Signup.
            </div>
            <div className="form-group flex flex-col ">
              <label
                className="font-['Open_Sans'] font-semibold text-base sm:text-xl"
                htmlFor="InputUsername"
              >
                Username <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                className="form-control  outline-none text-base sm:text-2xl border border-gray-300 bg-[#fafafa] p-2 sm:p-4 rounded-md sm:rounded-xl  "
                id="InputUsername"
              />
            </div>

            <div className="form-group flex flex-col">
              <label
                className="font-['Open_Sans'] font-semibold  text-base sm:text-xl"
                htmlFor="InputEmail1"
              >
                Email address<span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                className="outline-none text-base sm:text-2xl border border-gray-300 bg-[#fafafa] p-2 sm:p-4 rounded-md sm:rounded-xl "
              />
            </div>
            <div className="form-group flex flex-col">
              <label
                className="font-['Open_Sans'] font-semibold text-base sm:text-xl"
                htmlFor="InputPassword1"
              >
                Password<span className="text-red-600">*</span>
              </label>
              <input
                className="outline-none text-base sm:text-2xl border border-gray-300 bg-[#fafafa] p-2 sm:p-4 rounded-md sm:rounded-xl "
                type="password"
              />
            </div>

            <button
               className="text-base sm:text-3xl font-bold border text-white border-gray-300  bg-[#00A36A] p-2 sm:p-4 rounded-full font-['Open_Sans']"
              type="submit"
            >
              Create Account
            </button>

            <div className="signupcard_footer__text text-center font-['Open Sans'] text-sm sm:text-xl">
              Already have an account?{" "}
              <a href="#">
                {" "}
                <span className="font-semibold text-[#00A36A]">Sign in</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
