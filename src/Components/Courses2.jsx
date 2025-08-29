import React from "react";
import computer from "../img/computer.svg";
import coder from "../img/Coder.svg";
import { FaArrowRightLong } from "react-icons/fa6";
import Mobile from "../img/mobile.svg";
import AI from "../img/AI.svg";
import pen from "../img/pen.svg";
import infinte from "../img/Infinite.svg";
import HTML from "../img/HTML.svg";
import AI2 from "../img/AI2.svg";
import dev from "../img/DevOps.svg";
import UI from "../img/UI.svg";

const Courses2 = () => {
  return (
    <div className="relative">
      <div className=" relative mx-auto   top-22 mb-30   flex flex-col justify-center items-center w-[1440px] h-[2500px]  opacity-100">
        <div className="absolute  m-auto  top-35 flex flex-col   w-[1160px] h-[2384px]    opacity-100">
          <div className=" flex flex-col items-center justify-center  gap-2">
            <div className=" w-[122px] h-[22px] font-commissioner font-medium text-[14px]  text-center uppercase text-[#000018]">
              OUR SERVICES
            </div>
            <div className="text-center w-[1160px] h-[44px] font-montserrat font-bold text-[32px] leading-[44px]   text-[#000018]">
              How can we <span className="text-[#F545A6]"> Help </span> ?
            </div>
            <p className="w-[568px] h-[88px] font-commissioner font-normal text-[18px] leading-[28px] tracking-[0] text-center text-[#000018] opacity-100">
              Our expert IT consultants provide tailored solutions to optimize
              your technology infrastructure and drive success
            </p>
          </div>

          <div className="flex flex-col">
            <div className="w-[1160px]  h-[450px] flex gap-40">
              <div className="w-[552px]  m-auto   h-[328px] rounded-[12px] flex flex-col gap-4 p-5 bg-white shadow-[0px_15px_55px_-5px_rgba(9,31,67,0.1)] opacity-100">
                <img
                  src={computer}
                  className="w-12 h-12 rounded-[6px] opacity-100  "
                />
                <h3 className="w-[345px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-[#000018]">
                  Web Development
                </h3>
                <p className="w-[361px] h-[130px] opacity-100   font-commissioner font-normal text-[16px] leading-[26px] tracking-[0%] text-[#171717]">
                  Elevate your online presence with our custom web development
                  services. We specialize in creating user-centric, responsive,
                  scalable, and secure websites that not only drive business
                  growth but also effectively engage your audience
                </p>
                <div className="w-[149px] h-[40px] items-center flex gap-[10px] opacity-100  text-center rounded-[8px] p-[16px] bg-[rgba(236,233,255,1)]  cursor-pointer">
                  <p className="w-[89px] h-[24px] opacity-100 text-[#6449FF] text-[15px] leading-[24px]  font-semibold font-commissioner text-center">
                    Read More
                  </p>
                  <div className=" text-[#6449FF] text-[15px] opacity-100 rotate-320 ">
                    <FaArrowRightLong />
                  </div>
                </div>
              </div>

              <div>
                <img src={coder} className="h-[450px] w-[450px]" />
              </div>
            </div>

            <div className="w-[1160px]  h-[450px] flex gap-40">
              <div>
                <img src={HTML} className="h-[450px] w-[450px]" />
              </div>

              <div className="w-[552px]  m-auto  h-[328px] rounded-[12px] flex flex-col gap-4 p-9 bg-white shadow-[0px_15px_55px_-5px_rgba(9,31,67,0.1)] opacity-100">
                <img
                  src={Mobile}
                  className="w-12 h-12 rounded-[6px] opacity-100  "
                />
                <h3 className="w-[345px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-[#000018]">
                  Mobile & App Development
                </h3>
                <p className="w-[504px] h-[78px] opacity-100   font-commissioner font-normal text-[16px] leading-[26px] tracking-[0%] text-[#171717]">
                  Transform your ideas into reality with our mobile app
                  development expertise. We design intuitive and robust apps for
                  iOS and Android, customized to meet your business's unique
                  needs
                </p>
                <div className="w-[149px] h-[40px] items-center flex gap-[10px] opacity-100  text-center rounded-[8px] p-[16px] bg-[rgba(236,233,255,1)] cursor-pointer">
                  <p className="w-[89px] h-[24px] opacity-100 text-[#6449FF] text-[15px] leading-[24px] font-semibold font-commissioner text-center">
                    Read More
                  </p>
                  <div className=" text-[#6449FF] text-[15px] opacity-100 rotate-320 ">
                    <FaArrowRightLong />
                  </div>
                </div>
              </div>
            </div>

            <div className="w-[1160px]  h-[450px] flex gap-40">
              <div className="w-[552px] m-auto  h-[328px] rounded-[12px] flex flex-col gap-4 p-9 bg-white shadow-[0px_15px_55px_-5px_rgba(9,31,67,0.1)] opacity-100">
                <img
                  src={AI}
                  className="w-12 h-12 rounded-[6px] opacity-100  "
                />
                <h3 className="w-[345px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-[#000018]">
                  AI & Machine Learing
                </h3>
                <p className="w-[504px] h-[78px] opacity-100   font-commissioner font-normal text-[16px] leading-[26px] tracking-[0%] text-[#171717]">
                  Leverage the power of AI and ML to gain insights, automate
                  processes, and enhance decision-making. Our AI solutions are
                  designed to help businesses stay ahead in a competitive
                  landscape
                </p>
                <div className="w-[149px] h-[40px] items-center flex gap-[10px] opacity-100  text-center rounded-[8px] p-[16px] bg-[rgba(236,233,255,1)] cursor-pointer">
                  <p className="w-[89px] h-[24px] opacity-100 text-[#6449FF] text-[15px] leading-[24px] font-semibold font-commissioner text-center">
                    Read More
                  </p>
                  <div className=" text-[#6449FF] text-[15px] opacity-100 rotate-320 ">
                    <FaArrowRightLong />
                  </div>
                </div>
              </div>

              <div>
                <img src={AI2} className="h-[450px] w-[450px]" />
              </div>
            </div>

            <div className="w-[1160px]  h-[450px] flex gap-40">
              <div>
                <img src={dev} className="h-[450px] w-[450px]" />
              </div>

              <div className="w-[552px] m-auto h-[328px] rounded-[12px] flex flex-col gap-3 p-9 bg-white shadow-[0px_15px_55px_-5px_rgba(9,31,67,0.1)] opacity-100">
                <img
                  src={infinte}
                  className="w-12 h-12 rounded-[6px] opacity-100  "
                />
                <h3 className="w-[345px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-[#000018]">
                  DevOps
                </h3>
                <p className="w-[504px] h-[78px] opacity-100   font-commissioner font-normal text-[16px] leading-[26px] tracking-[0%] text-[#171717]">
                  We optimize your infrastructure for efficiency, reliability,
                  and scalability, leveraging platforms like AWS, DigitalOcean,
                  and Azure to ensure your business can quickly adapt to change
                  and maintain a competitive edge
                </p>
                <div className="w-[149px] h-[40px] items-center flex gap-[10px] opacity-100  text-center rounded-[8px] p-[16px] bg-[rgba(236,233,255,1)] cursor-pointer">
                  <p className="w-[89px] h-[24px] opacity-100 text-[#6449FF] text-[15px] leading-[24px] font-semibold font-commissioner text-center">
                    Read More
                  </p>
                  <div className=" text-[#6449FF] text-[15px] opacity-100 rotate-320 ">
                    <FaArrowRightLong />
                  </div>
                </div>
              </div>
            </div>

            <div className="w-[1160px] h-[450px] flex gap-40">
              <div className="w-[552px] m-auto h-[328px] rounded-[12px] flex flex-col gap-4 p-9 bg-white shadow-[0px_15px_55px_-5px_rgba(9,31,67,0.1)] opacity-100">
                <img
                  src={pen}
                  className="w-12 h-12 rounded-[6px] opacity-100  "
                />
                <h3 className="w-[345px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-[#000018]">
                  UI/UX Design
                </h3>
                <p className="w-[504px] h-[78px] opacity-100   font-commissioner font-normal text-[16px] leading-[26px] tracking-[0%] text-[#171717]">
                  Create impactful user experiences with our UI/UX design
                  services. We focus on crafting visually appealing and
                  user-friendly designs that enhance customer engagement and
                  satisfaction
                </p>
                <div className="w-[149px] h-[40px] items-center flex gap-[10px] opacity-100  text-center rounded-[8px] p-[16px] bg-[rgba(236,233,255,1)] cursor-pointer">
                  <p className="w-[89px] h-[24px] opacity-100 text-[#6449FF] text-[15px] leading-[24px] font-semibold font-commissioner text-center">
                    Read More
                  </p>
                  <div className=" text-[#6449FF] text-[15px] opacity-100 rotate-320 ">
                    <FaArrowRightLong />
                  </div>
                </div>
              </div>

              <div>
                <img src={UI} className="h-[450px] w-[450px]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses2;
