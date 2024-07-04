import React, { useState } from 'react'
import logo from "../../assets/images/logo/logo.svg"
import Signin from "./Signin";
import { Link } from 'react-router-dom';

const validateUsername = (value) => {
  const usernameRegex = /^[a-zA-Z0-9_]{5,}$/;;
  if(value.trim()===""){
    return "Username is required"
  }
 if (!(value.match(usernameRegex))) {
return "Username must be at least 5 characters long." }
return null
};


const validateEmail = (value) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if(value.trim()===""){
    return "Email is required"
  }
  
    if (!(value.match(emailRegex))) {
    return "Enter a valid email"
  }
  return null;
};

const validatePassword =(value)=>{
  // const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{12,}$/; : regex for mininum of 12 characters containing upper,lower , symbol and number
  const passwordRegex = /^.{8,}$/;
  if(value.trim() === ""){
    return "Password is required"
  }
  if(!(value.match(passwordRegex))){
    return "requires mininum of 8 characters ";
  }
  return null
}






export default function Signup() {
  const  [account,setAccount] = useState(true)
  const  [password,setPassword] = useState("")
  const  [email,setEmail] = useState("")
  const  [username,setUsername] = useState("")
  const [passwordErr,setpasswordErr]=useState(null)
  const [usernameErr, setusernameErr] = useState((null));
  const [emailErr, setemailErr] = useState(null);


const handleUnameChange = (event)=>{
  const newValue = event.target.value;
  const error = validateUsername(newValue)
  setusernameErr(error)
  setUsername(newValue)
}

function handleEmailChange(event){
  const newValue = event.target.value
  const error = validateEmail(newValue)
setEmail(newValue)  
setemailErr(error)
}

const handlePassword=(event)=>{
  const newValue = event.target.value
  const error = validatePassword(newValue)
  setPassword(newValue)
  setpasswordErr(error)
}


const isFormSubmittable = () => {
  let canSubmit = false;
  // console.log(emailErr, passwordErr, usernameErr);
  if ((!usernameErr && !passwordErr && !emailErr) && (password && username && email)  ) {
    canSubmit = true;
  }
    return canSubmit;
};

// console.log(isFormSubmittable())

// const handleSubmit = (e) => {
//   e.preventDefault();
//   // if(isFormSubmittable()) {
//   //      action to carry out on successful form validation
//   // }
// };









  return (
    <>
      {account ? (
        <div className="container min-w-full h-screen  grid place-items-center     bg-[#f1f1f1] ">
          <div className="signupcard w-[85%] sm:w-full max-w-lg  p-[30px]    shadow-md rounded-3xl bg-white flex flex-col gap-8  ">
            <div className="signupcard__header ">
              {" "}
              <Link to={"/"} className="cursor-pointer">
                <img
                  src={logo}
                  className=" w-[60%]  sm:w-auto"
                  alt="WasteMarket"
                />
              </Link>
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
                  value={username}
                  onChange={handleUnameChange}
                  type="text"
                  className="form-control  outline-none text-base sm:text-2xl border border-gray-300 bg-[#fafafa] p-2 sm:p-4 rounded-md sm:rounded-xl  "
                  id="InputUsername"
                />
                {usernameErr && (
                  <div className="errormsg  bg-[#f8d7da] text-[#842029] text-base p-4 ">
                    {usernameErr}
                  </div>
                )}
              </div>

              <div className="form-group flex flex-col">
                <label
                  className="font-['Open_Sans'] font-semibold  text-base sm:text-xl"
                  htmlFor="InputEmail1"
                >
                  Email address<span className="text-red-600">*</span>
                </label>
                <input
                  value={email}
                  onChange={handleEmailChange}
                  type="text"
                  className="outline-none text-base sm:text-2xl border border-gray-300 bg-[#fafafa] p-2 sm:p-4 rounded-md sm:rounded-xl "
                />
                {emailErr && (
                  <div className="errormsg  bg-[#f8d7da] text-[#842029] text-base p-4 ">
                    {emailErr}
                  </div>
                )}
              </div>
              <div className="form-group flex flex-col">
                <label
                  className="font-['Open_Sans'] font-semibold text-base sm:text-xl"
                  htmlFor="InputPassword1"
                >
                  Password<span className="text-red-600">*</span>
                </label>

                <input
                  value={password}
                  onChange={handlePassword}
                  className="outline-none text-base sm:text-2xl border border-gray-300 bg-[#fafafa] p-2 sm:p-4 rounded-md sm:rounded-xl "
                  type="password"
                />
                {passwordErr && (
                  <div className="errormsg  bg-[#f8d7da] text-[#842029] text-base p-4 ">
                    {passwordErr}
                    {/* {(passwordErr === "requires mininum of 12 characters and at least one")
                    &&

                    (<ul className="flex gap-1 text-black">
                      <li className="text-xs">Uppercase letter, </li>
                      <li className="text-xs">lowercase letter,</li>
                      <li className="text-xs">Numeral, </li>
                      <li className="text-xs">Symbol.</li>
                    </ul>) */}
                  </div>
                )}
              </div>
              
              {isFormSubmittable() ? (
                <button
                  className="text-base sm:text-3xl font-bold border text-white border-gray-300  bg-[#00c17d] p-2 sm:p-4 rounded-full font-['Open_Sans']"
                  type="submit"
                >
                  Create Account
                </button>
              ) : (
                <button
                  disabled
                  className="text-base sm:text-3xl font-bold border text-white border-gray-300  bg-[#00A36A] p-2 sm:p-4 rounded-full font-['Open_Sans']"
                  type="submit"
                >
                  Create Account
                </button>
              )}

              <div className="signupcard_footer__text text-center font-['Open Sans'] text-sm sm:text-xl">
                Already have an account?{" "}
                <span
                  onClick={() => setAccount(!account)}
                  className="cursor-pointer font-semibold text-[#00A36A]"
                >
                  Sign in
                </span>
              </div>
            </form>
          </div>
        </div>
      ) : (
        <Signin />
      )}
    </>
  );
}

