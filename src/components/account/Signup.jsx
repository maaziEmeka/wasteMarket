import React from 'react'
import logo from "../../assets/images/logo/logo.svg"

export default function Signup() {
  return (
    <>
      <div className="container min-w-full h-screen  grid place-items-center     bg-[#f1f1f1] ">
        <div className="signupcard w-[85%] sm:w-full max-w-lg p-[30px]   m-auto shadow-md rounded-3xl bg-white flex flex-col gap-8  ">
          <div className="signupcard__header">
            {" "}
            <a href="" className="flex-grow flex-shrink-0">
              <img src={logo} alt="WasteMarket" />
            </a>
          </div>
          <form className="grid grid-cols-1  gap-8">
            <div className="signupcard__body__title  text-4xl font-semibold">
              Signup.
            </div>
            <div className="form-group flex flex-col ">
              <label
                className="font-['Open_Sans'] font-semibold text-xl"
                htmlFor="InputUsername"
              >
                Username or Business Name<span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                className="form-control  outline-none text-2xl border border-gray-300 bg-[#fafafa] p-4 rounded-xl  "
                id="InputUsername"
              />
            </div>

            <div className="form-group flex flex-col">
              <label
                className="font-['Open_Sans'] font-semibold text-xl"
                htmlFor="InputEmail1"
              >
                Email address<span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                className="outline-none text-2xl border border-gray-300 bg-[#fafafa] p-4 rounded-xl "
              />
            </div>
            <div className="form-group flex flex-col">
              <label
                className="font-['Open_Sans'] font-semibold text-xl"
                htmlFor="InputPassword1"
              >
                Password<span className="text-red-600">*</span>
              </label>
              <input
                className="outline-none text-2xl border border-gray-300 bg-[#fafafa] p-4 rounded-xl "
                type="password"
              />
            </div>
            <button
              className="text-3xl font-bold border text-white border-gray-300 bg-[#00A36A] p-4 rounded-full font-['Open_Sans']"
              type="submit"
            >
              Sign up
            </button>

            <div className="signupcard_footer__text text-center font-['Open Sans']  text-xl">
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
