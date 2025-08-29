import React from "react";
import Main from "../Components/Main";
import Navbar from "../Components/Navbar";
import Skills from "../Components/Slider";
import Values from "../Components/Values";
import Form from "../Components/Form";
import Footer from "../Components/Footer";
import Courses2 from "../Components/Courses2";
import { FaArrowRightLong } from "react-icons/fa6";
import Hero from "../img/Hero2.svg";

const Services = () => {
  return (
    <div>
      <Navbar />

      <div className=" bg-[url('/src/img/Gradient-1.svg')] mt-8   bg-[url('/src/img/Gradient.svg')] bg-no-repeat bg-cover rounded-[24px] ">
        <div className="w-[1206px]  h-[700px]    top-5  m-auto relative  ">
          <div className="relative top-[148px] right-5 ml-auto w-[1160px]   h-[442px]  rotate-0 opacity-100  flex gap-[32px]  ">
            <div className="absolute top-[40px] w-[516px] h-[338px] rotate-0 opacity-100 flex gap-[12px] flex-col">
              <div className="w-[255px] h-[22px] text-[rgba(245,69,166,1)]  opacity-100 font-commissioner font-medium text-[14px]  uppercase text-left">
                YOUR VISION. OUR EXPERTISE
              </div>
              <h1 className="w-[516px] h-[120px] rotate-0 opacity-100   font-montserrat font-bold text-[45px] leading-[60px] tracking-[-0.5%] text-[rgba(0,0,24,1)] text-left">
                <span className="w-[516px] h-[120px] rotate-0 opacity-100 font-montserrat font-bold text-[55px]  text-[rgba(100,73,255,1)] text-left">
                  Empowering
                </span>
                Your <br />
                Digital Journey
              </h1>
              <div className=" font-normal text-[18px] leading-[28px] align-middle  font-commissioner">
                Delivering tailored IT engineering solutions to turn your
                digital ambitions into reality. From concept to implementation,
                we bring precision, innovation, and expertise to grow your
                business
              </div>
              <a
                href="#formSection"
                className="relative text-center w-[160px] h-[48px] top-[20px]  opacity-100 flex gap-[10px] pt-[10px] pr-[25px] pb-[10px] pl-[25px] 
                         rounded-[8px] bg-[#000018] transition-all duration-100ms ease-out hover:bg-[#6449FF] hover:shadow-[0px_1px_4px_rgba(100,73,255,0.4)]
                         text-[rgba(255,255,255,1)] font-commissioner font-semibold text-[16px] cursor-pointer leading-[24px] rotate-0  items-center justify-center "
              >
                {" "}
                Get Started <FaArrowRightLong className="rotate-320" />{" "}
              </a>
            </div>

            <div>
              <img
                src={Hero}
                alt="Main"
                className="absolute w-[540px] h-[360px] top-[41px] left-[620px] opacity-100 rotate-0"
              />
            </div>
          </div>
        </div>
      </div>
      <Skills />
      <Courses2 />
      <Values />
      <Form />
      <Footer />
    </div>
  );
};

export default Services;
