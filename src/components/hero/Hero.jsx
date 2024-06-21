import hero from "../../assets/images/hero/hero3.png"

const Hero = () => {
  return (
    <>
      <div className="  h-screen bg-[#266024] px-6 md:px-10 ">
        <div className=" herogrid max-w-[1440px] mx-auto h-screen grid items-center md:grid-cols-2  ">
          <div className="text grid grid-cols-2 gap-y-4  ">
            <div className="col-span-2 text-white font font-semibold text-7xl leading-[80px] ">
              Unlock the hidden
            value in your Trash
            </div>
            <p className="col-span-2   font-medium text-2xl leading-7 text-slate-200   ">
              In just a few clicks you can transform your trash-can into a
              money-making-can, make lucrative trades with materials you intend
              disposing.
            </p>

            <span className=" bg-[#00A36A] shadow-green-600 text-2xl cursor-pointer w-[250px]  text-white font-medium rounded-[10px] text-center p-3">
              Get Started
            </span>
            <span className="border-2 border-solid border-white shadow-green-600 text-2xl cursor-pointer w-[250px]  text-white font-medium rounded-[10px] text-center p-3">
              Learn More
            </span>
          </div>

          <div className="image col-[1/-1] self-end  max-w-[60%] justify-self-end  ">
            <img src={hero}  className="ml-auto max-w-[100%] w-full object-fill    rounded-b-2xl" alt="pretty-young-black-lady-holding-money"  />



          </div>







        </div>
      </div>
    </>
  );
};
export default Hero;


