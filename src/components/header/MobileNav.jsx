const Nav = () => {
  return (
    <>
      <div className=" flex-[100%] lg:hiddden transition-all duration-500 ">
        <nav className="">
          <ul className=" p-0 list-none  ">
            <li className=" my-8 text-lg   ">
              <a href="">About</a>
            </li>
            <li className=" my-8 text-lg">
              <a href="">Services</a>
            </li>
            <li className=" my-8 text-lg">
              <a href="">FAQs</a>
            </li>
            <li className=" my-8 text-lg">
              <a href="">Contact</a>
            </li>
            <li className=" my-8 text-lg">
              <a href="">Guide</a>
            </li>
          </ul>
        </nav>
        <span className="flex gap-x-4 justify-between my-8 w-full">
          <a
            className="text-center shadow-md flex-initial  font-medium inline-block p-[10px] rounded-full w-[120px] h-[39] bg-[#00A36A] text-white"
            href=""
          >
            Login
          </a>
          <a
            className="text-center shadow-md flex-initial border border-solid border-[#00A36A] font-medium inline-block p-[10px] rounded-full w-[120px] h-[39] bg-white text-[#00A36A]"
            href=""
          >
            Sign Up
          </a>
        </span>
      </div>
    </>
  );
};
export default Nav;
