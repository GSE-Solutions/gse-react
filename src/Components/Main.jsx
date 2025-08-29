import React from "react";
import MainPic from "../img/main.svg";
import arrow from "../img/image.svg";
import { FaArrowRightLong } from "react-icons/fa6";

const Main = () => {
  return (
    <div>
      <div className=" bg-[url('/src/img/Gradient-1.svg')] mt-8 bg-[url('/src/img/Gradient.svg')] bg-no-repeat bg-cover rounded-[24px] ">
        <div className="w-[1206px]  h-[700px]  top-5  m-auto relative  ">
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
                   rounded-[8px] bg-[#000018] transition-all duration-100ms ease-out hover:bg-[#6449FF] hover:shadow-[0_0_15px_rgba(100,73,255,0.6)] duration-300
                   text-[rgba(255,255,255,1)] font-commissioner font-semibold text-[16px] cursor-pointer leading-[24px] rotate-0  items-center justify-center "
              >
                {" "}
                Get Started <FaArrowRightLong className="rotate-320" />{" "}
              </a>
            </div>

            <div>
              <img
                src={MainPic}
                alt="Main"
                className="absolute w-[540px] h-[360px] top-[41px] left-[620px] opacity-100 rotate-0"
              />
              <img
                src={arrow}
                alt="arrow"
                className="absolute w-[200px] h-[60px] top-[400px] left-[230px]  opacity-100 rotate-6.23 mix-blend-difference "
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Main;
