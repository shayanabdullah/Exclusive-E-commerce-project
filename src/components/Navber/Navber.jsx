import React from "react";
import { motion } from "motion/react";
import { fadeIn } from "../../utils/motion";
import { FiSearch } from "react-icons/fi";
import { GoHeart } from "react-icons/go";
import { PiShoppingCart } from "react-icons/pi";
import { LuUser } from "react-icons/lu";
import { FaBars } from "react-icons/fa";
const Navber = () => {
  return (
    <>
      {/* Header */}
      <motion.header
        variants={fadeIn("down", 0.3)}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: true }}
        className="bg-(--black) py-2 md:py-4 xs:hidden normal:block "
      >
        <div className="container">
          <div className="header-contents flex justify-end gap-5 px-4 items-center md:gap-[228px]">
            <div className="text">
              <p className="text-(--text-secondary) font-poppins font-normal text-[10px] leading-[150%] md:text-[14px] flex gap-2 items-center">
                Summer Sale For All Swim Suits And Free Express Delivery - OFF
                50%!{" "}
                <a href="#" className="pl-2 font-semibold underline ">
                  Shop Now
                </a>
              </p>
            </div>
            <div className="">
              <select
                name="lan"
                className="text-(--text-secondary) bg-(--black) outline-0 md:px-4 text-xs md:text-base"
              >
                <option value="english">English</option>
                <option value="bangla">Bangla</option>
              </select>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Navber */}

      {/* desktop navber */}
      <motion.nav
        variants={fadeIn("up", 0.3)}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: true }}
        className="pt-10 pb-4 bg-(--white) border-b border-(--black)/25 px-3 hidden md:block"
      >
        <div className="container">
          <div className="nav-main flex justify-between items-center ">
            <div className="logo pr-[236px]">
              <h1 className="text-2xl font-bold font-inter">Exclusive</h1>
            </div>
            <div className="menu-items ">
              <ul className="flex items-center md:gap-6 lg:gap-12">
                <li>
                  <a
                    href="#"
                    className='md:text-[14px] lg:text-base  font-poppins font-normal text-(--text-primary) relative after:absolute after:-bottom-0.5 after:left-0 after:content-[""] after:w-0 after:h-0.5 after:bg-(--black)/45 hover:after:w-full after:transition-all after:duration-300 after:ease-in-out'
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className='md:text-[14px] lg:text-base  font-poppins font-normal text-(--text-primary) relative after:absolute after:-bottom-0.5 after:left-0 after:content-[""] after:w-0 after:h-0.5 after:bg-(--black)/45 hover:after:w-full after:transition-all after:duration-300 after:ease-in-out'
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className='md:text-[14px] lg:text-base  font-poppins font-normal text-(--text-primary) relative after:absolute after:-bottom-0.5 after:left-0 after:content-[""] after:w-0 after:h-0.5 after:bg-(--black)/45 hover:after:w-full after:transition-all after:duration-300 after:ease-in-out'
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className='md:text-[14px] lg:text-base  font-poppins font-normal text-(--text-primary) relative after:absolute after:-bottom-0.5 after:left-0 after:content-[""] after:w-0 after:h-0.5 after:bg-(--black)/45 hover:after:w-full after:transition-all after:duration-300 after:ease-in-out'
                  >
                    Shop
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className='md:text-[14px] lg:text-base font-poppins font-normal text-(--text-primary) relative after:absolute after:-bottom-1 after:left-0 after:content-[""] after:w-0 after:h-0.5 after:bg-(--black)/45 hover:after:w-full after:transition-all after:duration-300 after:ease-in-out'
                  >
                    Signup
                  </a>
                </li>
              </ul>
            </div>
            <div className="w-full flex justify-end items-center gap-6">
              {/* search */}
              <div className="search-btn max-w-[290px] w-full relative ml-3">
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="py-2.5 pl-5 bg-(--input-bg) rounded-md w-full outline-0 border border-transparent focus:border-(--black)/25 text-[16px] font-poppins font-medium  text-(--text-primary)"
                />
                <i className="absolute top-2.5 right-5 text-2xl">
                  <FiSearch />
                </i>
              </div>
              <div className="flex items-center gap-4 ml-6">
                <a href="#">
                  <div className="w-8 h-8 rounded-full hover:bg-(--button-primary) hover:text-white duration-300 flex items-center justify-center text-xl">
                    <GoHeart />
                  </div>
                </a>
                <a href="#">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-2xl relative">
                    <PiShoppingCart />
                    <span className="w-5 h-5 absolute -top-1 -right-1 justify-center text-(--text-secondary) rounded-full bg-(--button-primary) text-xs flex items-center">2</span>
                  </div>
                </a>
                <a href="#">
                  <div className="w-8 h-8 rounded-full hover:bg-(--button-primary) hover:text-white duration-300 flex items-center justify-center text-xl">
                    <LuUser />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* mobile navber */}
      <nav className="border-b border-(--black) md:hidden">
        <div className="nav-main pt-5 pb-2 px-4 flex items-center justify-between">
          {/* logo */}
          <div className="logo">
             <h1 className="text-xl font-bold font-inter">Exclusive</h1>
          </div>
       <div className="flex items-center gap-5">
           <div className="icons flex items-center gap-4">
                  <a href="#">
                  <div className="w-8 h-8 rounded-full hover:bg-(--button-primary) hover:text-white duration-300 flex items-center justify-center text-xl">
                    <GoHeart />
                  </div>
                </a>
                <a href="#">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-2xl relative">
                    <PiShoppingCart />
                    <span className="w-5 h-5 absolute -top-1 -right-1 justify-center text-(--text-secondary) rounded-full bg-(--button-primary) text-xs flex items-center">2</span>
                  </div>
                </a>
                <a href="#">
                  <div className="w-8 h-8 rounded-full hover:bg-(--button-primary) hover:text-white duration-300 flex items-center justify-center text-xl">
                    <LuUser />
                  </div>
                </a>
          </div>
   <div className="nav-btn">
            <FaBars/>
          </div>
       </div>
        </div>
      </nav>

            <div className="search-btn  w-full relative px-3 pb-5 pt-5 md:hidden">
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="py-2.5 pl-5 bg-(--input-bg) rounded-md w-full outline-0 border border-transparent focus:border-(--black)/25 text-[16px] font-poppins font-medium  text-(--text-primary)"
                />
                <button className="absolute top-7 right-7 text-2xl cursor-pointer">
                  <FiSearch />
                </button>
              </div>
    </>
  );
};

export default Navber;
