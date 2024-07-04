import recycle from "../../assets/images/illustration/recycle.svg";
import garden from "../../assets/images/illustration/garden.svg";
import { Link } from "react-scroll";

function About() {
  return (
    <>
      <div
        id="about"
        className="min-h-screen py-20 px-6 md:px-10  bg-[#f1fff1]"
      >
        <div className="mx-auto max-w-[1440px] grid gap-y-20 lg:gap-y-0  lg:grid-cols-[repeat(auto-fit,minmax(50%,auto))] place-items-center justify-between md:items-center  ">
          <img
            className="lg:justify-self-start"
            src={recycle}
            alt="recycle-image"
          />
          <div className="order-first lg:order-none flex items-center md:items-start flex-col gap-5 text-center md:text-left lg:items-end lg:text-right xl:items-start xl:text-left">
            <h1 className="md:text-5xl text-2xl font-black font-['Open_Sans'] ">
              WHO WE ARE
            </h1>
            <p className="text-lg md:text-3xl font-['Open_Sans'] ">
              A firm dedicated to the provision of solutions to eradicate land
              and water pollution , leveraging information technology and
              economical incentives.
            </p>
            <Link to="services" smooth={true} duration={500} className=" border-2 border-solid border-[#255f23] shadow-green-600  sm:text-2xl cursor-pointer  text-[#255f23] font-medium rounded-[10px] text-center px-10 p-3">
              Our Services
            </Link>
          </div>
          <div className=" flex flex-col items-center md:items-end lg:items-start lg:text-left gap-5 text-center md:text-right">
            <h1 className="md:text-5xl text-2xl font-black font-['Open_Sans'] ">
              WHAT WE DO
            </h1>
            <p className="text-lg md:text-3xl font-['Open_Sans']">
              We build technologies and provide facilities that enable better,
              safer and healthier environment for living , to make waste
              management and waste recycling a revenue market.
            </p>
            <Link to="contact" smooth={true} duration={500} className="  bg-[#00A36A]  shadow-green-600  sm:text-2xl cursor-pointer  text-white font-medium rounded-[10px] text-center px-10 p-3">
              Get in Touch
            </Link>
          </div>
          <img
            className="lg:justify-self-center "
            src={garden}
            alt="garden illustration"
          />
        </div>
      </div>
    </>
  );
}
export default About;  