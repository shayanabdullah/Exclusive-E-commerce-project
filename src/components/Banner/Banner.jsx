import React, { useState } from "react";
import { motion } from "motion/react";
import { fadeIn } from "../../utils/motion";
import { CgChevronDown } from "react-icons/cg";
import { li } from "motion/react-client";
import { FaApple, FaArrowRight } from "react-icons/fa";
import banner from "../../assets/banner.png";
import laptop from "../../assets/laptop.png";
import airpods from "../../assets/airpods.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { IoLaptopOutline } from "react-icons/io5";

const Banner = () => {
  const settings = {
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 2500,

  };
  const catagoriesData = [
    { id: 1, text: "Woman’s Fashion" },
    { id: 2, text: "Men’s Fashion" },
    { id: 3, text: "Electronics" },
    { id: 4, text: "Home & Lifestyle" },
    { id: 5, text: "Medicine" },
    { id: 6, text: "Sports & Outdoor" },
    { id: 7, text: "Baby’s & Toys" },
    { id: 8, text: "Groceries & Pets" },
    { id: 9, text: "Health & Beauty" },
  ];

  const [dropDown, setDropDwn] = useState(true);

  const handleDropDown = () => {
    setDropDwn(!dropDown);
  };

  return (
    <>
      <motion.section
        variants={fadeIn("down", 0.4)}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: true }}
        className="bg-white"
      >
        <div className="container">
          <div className="banner-main md:grid md:grid-cols-4 ">

            {/* desktop catagory */}
     <div className="hidden md:block py-4  ">
             <motion.div  variants={fadeIn('up', 0.5)} className="catagories border-r border-(--black)/45 mr-10 pt-14 flex flex-col justify-center min-h-[355px]  md:block">
              <div className="catagories-contents">
                <div
                  className="heading flex items-center gap-2 font-inter font-semibold text-2xl text-(--text-primary) cursor-pointer pb-5"
                  onClick={handleDropDown}
                >
                  <h1>Categories</h1>
                  <i className={` transition-all duration-300 ease-in-out ${dropDown ? 'rotate-180' : ''}`}>
                    <CgChevronDown />
                  </i>
                </div>

                <div className={`catagory`}>
                  <ul className={`drop-down ${dropDown ? "show" : "close"}`}>
                    <div className="drop-down-list">
                      {catagoriesData.map((item) => (
                        <li key={item.id}>
                          <a href="#">{item.text}</a>
                        </li>
                      ))}
                    </div>
                  </ul>
                </div>
              </div>
            </motion.div>
     </div>

            {/* Banner */}
             <motion.div
             variants={fadeIn('up', 0.6)}
             className="banner md:col-span-3 md:pt-14 pt-2">
              <div className="banner-main">
                <Slider {...settings}>
                  <div className="banner-contents flex! items-center md:gap-[38px] justify-between w-full bg-(--black) ">
                    <div className="text-box text-(--white) md:pl-16 md:pb-12 md:pt-15 px-4 py-[33px]">
                      <div className="flex items-center gap-3 md:gap-6 pb-5">
                        <i className="text-2xl md:text-5xl">
                          <FaApple />
                        </i>
                        <p className="para text-[14px]">iPhone 14 Series</p>
                      </div>
                      <h1 className="font-semibold text-4xl md:text-5xl md:leading-[65px] pb-6">
                        Up to 10% <span className="md:block"> off Voucher</span>
                      </h1>
                      <button className="flex items-center gap-2 para font-medium! cursor-pointer relative after:absolute after:-bottom-1 after:left-0 after:content-[''] after:w-0 after:h-px  after:bg-(--white) hover:after:w-full after:transition-all after:duration-300 group after:ease-in-out">
                        Shop Now{" "}
                        <FaArrowRight className="group-hover:ml-2  transition-all duration-300" />
                      </button>
                    </div>

                    <div className="right pt-4 w-[180px] sm:w-[334px] md:w-[505px]">
                      <img src={banner} alt="hero-img" className="w-full" />
                    </div>
                  </div>

                  <div className="banner-contents flex! items-center gap-[38px]  w-full bg-(--black) h-[238px] md:h-auto">
                    <div className="text-box text-(--white) md:pl-16 md:pb-12 md:pt-15 px-4 py-5  justify-between">
                      <div className="flex items-center gap-3 md:gap-6 pb-5">
                        <i className="text-2xl md:text-5xl">
                          <IoLaptopOutline />
                        </i>
                        <p className="para text-[14px]">Laptop Pro Series</p>
                      </div>
                      <h1 className="font-semibold text-3xl md:text-5xl md:leading-[65px] pb-6">
                        Save Up to 20% on Laptops
                      </h1>
                      <button className="flex items-center gap-2 para font-medium! cursor-pointer relative after:absolute after:-bottom-1 after:left-0 after:content-[''] after:w-0 after:h-px  after:bg-(--white) hover:after:w-full after:transition-all after:duration-300 group after:ease-in-out">
                        Shop Now{" "}
                        <FaArrowRight className="group-hover:ml-2  transition-all duration-300" />
                      </button>
                    </div>
                    <div className="right pt-4 w-[250px] md:w-[400px] h-full">
                      <img src={laptop} alt="hero-img" className="md:max-h-[339px] w-full" />
                    </div>
                  </div>

                  <div className="banner-contents flex! items-center gap-[38px] justify-between w-full bg-(--black)  ">
                    <div className="text-box text-(--white) md:pl-16 md:pb-12 md:pt-15 px-4 py-5 ">
                      <div className="flex items-center gap-3 md:gap-6 pb-5">
                        <i className="text-2xl md:text-5xl">
                          <FaApple />
                        </i>
                        <p className="para text-[14px]">AirPods Pro 2nd Gen</p>
                      </div>
                      <h1 className="font-semibold text-3xl md:text-5xl md:leading-[65px] pb-6">
                        Up to 15% Off Wireless Earbuds
                      </h1>
                      <button className="flex items-center gap-2 para font-medium! cursor-pointer relative after:absolute after:-bottom-1 after:left-0 after:content-[''] after:w-0 after:h-px  after:bg-(--white) hover:after:w-full after:transition-all after:duration-300 group after:ease-in-out">
                        Shop Now{" "}
                        <FaArrowRight className="group-hover:ml-2  transition-all duration-300" />
                      </button>
                    </div>
                    <div className="right pt-4 w-[230px] sm:w-[300px] md:w-[400px]">
                      <img src={airpods} alt="hero-img" className="md:max-w-[400px] md:max-h-[400px] w-full" />
                    </div>
                  </div>
                </Slider>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default Banner;
