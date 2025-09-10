import { Link as Links} from "react-scroll";
import hero from "../../assets/images/hero/hero3.png"
import bag from "../../assets/images/illustration/moneybag.svg"
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <>
      <div id="hero" className="  h-screen overflow-hidden bg-[#266024] px-6 md:px-10">
        <div className=" herogrid relative max-w-[1440px] mx-auto h-screen grid lg:grid-cols-[repeat(auto-fit,minmax(50%,auto))] place-items-center ">
          <div className="text relative z-1 col-[1/span 1]   grid grid-cols-[repeat(2,minmax(auto,1fr))] gap-y-4 place-items-center lg:justify-items-start  sm:self-center text-center lg:text-left">
            <div className="col-span-full font-['Open_Sans']   text-white leading-tight lg:leading-[60px] font-bold text-[8vw] lg:text-5xl xl:text-[58px] xl:leading-[60px]">
              Unlock the hidden
              <br />
              value{" "}
              <span className="">
                <img
                  className="inline-block max-w-[9vw] "
                  src={bag}
                  alt="money-bag"
                />
              </span>{" "}
              in your Trash
            </div>
            <p className="col-span-full font-['Open_Sans'] text-2xl leading-7 text-slate-200 text-xl  ">
              In just a few clicks you can transform your trash-can into a
              money-making-can, make lucrative trades with materials you intend
              disposing.
            </p>

            <Link to={"signup"} className="col-span-full md:col-span-1  border-2 border-[#00A36A] bg-[#00A36A] shadow-green-600 text-xl sm:text-2xl cursor-pointer lg:w-[90%]   text-white font-medium rounded-[10px] text-center p-3 px-10 lg:px-0   ">
              Get Started
            </Link>

            <Links to="guide" smooth={true} duration={500} className="hidden md:inline-block lg:justify-self-end  border-2 border-solid border-white shadow-green-600 text-xl  sm:text-2xl cursor-pointer  lg:w-[90%]    text-white font-medium rounded-[10px] text-center px-10 lg:px-0 p-3">
              Learn More
            </Links>
          </div>

          <div className="image    sm:hidden  lg:block col-[1/-1] self-end lg:justify-self-end  xl:max-w-[60%] lg:max-w-[70%] max-w-[100%]  ">
            <img
              src={hero}
              className="ml-auto max-w-[100%] w-full  rounded-b-2xl"
              alt="pretty-young-black-lady-holding-money"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;


