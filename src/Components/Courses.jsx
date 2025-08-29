import React from "react";
import Gradient from "../img/Gradient.svg";
import Gradient2 from "../img/Gradient-1.svg";
import Mobile from "../img/mobile.svg";
import { FaArrowRightLong } from "react-icons/fa6";
import infinte from "../img/Infinite.svg";
import computer from "../img/computer.svg";
import AI from "../img/AI.svg";
import pen from "../img/pen.svg";

const Courses = () => {
  return (
    <div className=" mt-61 w-full h-[1484px] opacity-100 bg-[rgba(0,0,24,1)]">
      <div className="w-[762px] h-[520px]  top-[-121px] left-[795px] opacity-80 rounded-[77px]">
        <img
          src={Gradient}
          className="w-[380px] h-[520px] relative blur-[70px]  left-300  rounded-[77px] "
        />
        <img
          src={Gradient2}
          className="w-[380px] h-[520px] relative bottom-155 left-340  rounded-[77px] blur-[50px]  rotate-180"
        />
      </div>

      <div>
        <section className="relative bottom-90  mx-auto w-[1160px] h-[1272px] opacity-100  text-white">
          <div class="w-[1160px] h-[1064px] flex gap-[56px]  opacity-100 ">
            <div className="flex w-[552px] gap-[56px] h-[896px]  opacity-100 flex-col ">
              <div className="w-[552px] h-[144px] opacity-100 flex flex-col gap-[8px]">
                <h1 className="w-[122px] h-[22px] font-commissioner font-medium text-[14px]  tracking-[2px] uppercase text-white inline-flex items-center justify-center">
                  Our Services
                </h1>
                <h2 className="font-montserrat font-bold text-[32px] leading-[44px] tracking-[-0.5%] max-w-[552px]">
                  How can we{" "}
                  <span className="text-[rgba(245,69,166,1)]">Help</span>?
                </h2>
                <p class="max-w-[508px] font-commissioner font-normal text-[18px] leading-[28px] text-white">
                  Our expert IT consultants provide tailored solutions to
                  optimize your technology infrastructure and drive success.
                </p>
              </div>

              <div class="grid  gap-6">
                <div className="w-[552px]  h-[328px] rounded-[12px] flex flex-col gap-4 p-9 bg-white shadow-[0px_15px_55px_-5px_rgba(9,31,67,0.1)] opacity-100">
                  <img
                    src={Mobile}
                    className="w-12 h-12 rounded-[6px] opacity-100  "
                  />
                  <h3 className="w-[345px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-[#000018]">
                    Mobile & App Development
                  </h3>
                  <p className="w-[504px] h-[78px] opacity-100   font-commissioner font-normal text-[16px] leading-[26px] tracking-[0%] text-[#171717]">
                    Transform your ideas into reality with our mobile app
                    development expertise. We design intuitive and robust apps
                    for iOS and Android, customized to meet your business's
                    unique needs
                  </p>
                  <div className="w-[149px] hover:shadow-[0_0_15px_rgba(100,73,255,0.6)] transition duration-300 h-[40px] items-center flex gap-[10px] opacity-100 border-[1.5px] text-center rounded-[8px] p-[16px] bg-[rgba(236,233,255,1)] cursor-pointer">
                    <p className="w-[89px] h-[24px] opacity-100 text-[#6449FF] text-[15px] leading-[24px] font-semibold font-commissioner text-center ">
                      Learn More
                    </p>
                    <div className=" text-[#6449FF] text-[15px] opacity-100 rotate-320 ">
                      <FaArrowRightLong />
                    </div>
                  </div>
                </div>

                <div className="w-[552px]  h-[328px] rounded-[12px] flex flex-col gap-3 p-9 bg-white shadow-[0px_15px_55px_-5px_rgba(9,31,67,0.1)] opacity-100">
                  <img
                    src={infinte}
                    className="w-12 h-12 rounded-[6px] opacity-100  "
                  />
                  <h3 className="w-[345px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-[#000018]">
                    DevOps
                  </h3>
                  <p className="w-[504px] h-[78px] opacity-100   font-commissioner font-normal text-[16px] leading-[26px] tracking-[0%] text-[#171717]">
                    We optimize your infrastructure for efficiency, reliability,
                    and scalability, leveraging platforms like AWS,
                    DigitalOcean, and Azure to ensure your business can quickly
                    adapt to change and maintain a competitive edge
                  </p>
                  <div className="w-[149px] h-[40px] items-center hover:shadow-[0_0_15px_rgba(100,73,255,0.6)] transition duration-300 flex gap-[10px] opacity-100 border-[1.5px] text-center rounded-[8px] p-[16px] bg-[rgba(236,233,255,1)] cursor-pointer">
                    <p className="w-[89px] h-[24px] opacity-100 text-[#6449FF] text-[15px] leading-[24px] font-semibold font-commissioner text-center">
                      Learn More
                    </p>
                    <div className=" text-[#6449FF] text-[15px] opacity-100 rotate-320 ">
                      <FaArrowRightLong />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex w-[552px] h-[1064px] flex-col  opacity-100">
              <div class="grid  gap-6">
                <div className="w-[552px]  h-[328px] rounded-[12px] flex flex-col gap-4 p-8 bg-white shadow-[0px_15px_55px_-5px_rgba(9,31,67,0.1)] opacity-100">
                  <img
                    src={computer}
                    className="w-12 h-12 rounded-[6px] opacity-100  "
                  />
                  <h3 className="w-[345px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-[#000018]">
                    Web Development
                  </h3>
                  <p className="w-[504px] h-[78px] opacity-100   font-commissioner font-normal text-[16px] leading-[26px] tracking-[0%] text-[#171717]">
                    Elevate your online presence with our custom web development
                    services. We specialize in creating user-centric,
                    responsive, scalable, and secure websites that not only
                    drive business growth but also effectively engage your
                    audience
                  </p>
                  <div className="w-[149px] h-[40px] items-center hover:shadow-[0_0_15px_rgba(100,73,255,0.6)] transition duration-300 flex gap-[10px] opacity-100 border-[1.5px] text-center rounded-[8px] p-[16px] bg-[rgba(236,233,255,1)] mt-5 cursor-pointer">
                    <p className="w-[89px] h-[24px] opacity-100 text-[#6449FF] text-[15px] leading-[24px] font-semibold font-commissioner text-center">
                      Learn More
                    </p>
                    <div className=" text-[#6449FF] text-[15px] opacity-100 rotate-320 ">
                      <FaArrowRightLong />
                    </div>
                  </div>
                </div>

                <div className="w-[552px]  h-[328px] rounded-[12px] flex flex-col gap-4 p-9 bg-white shadow-[0px_15px_55px_-5px_rgba(9,31,67,0.1)] opacity-100">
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
                  <div className="w-[149px] h-[40px] items-center hover:shadow-[0_0_15px_rgba(100,73,255,0.6)] transition duration-300 flex gap-[10px] opacity-100 border-[1.5px] text-center rounded-[8px] p-[16px] bg-[rgba(236,233,255,1)] cursor-pointer">
                    <p className="w-[89px] h-[24px] opacity-100 text-[#6449FF] text-[15px] leading-[24px] font-semibold font-commissioner text-center">
                      Learn More
                    </p>
                    <div className=" text-[#6449FF] text-[15px] opacity-100 rotate-320 ">
                      <FaArrowRightLong />
                    </div>
                  </div>
                </div>

                <div className="w-[552px]  h-[328px] rounded-[12px] flex flex-col gap-4 p-9 bg-white shadow-[0px_15px_55px_-5px_rgba(9,31,67,0.1)] opacity-100">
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
                  <div className="w-[149px] h-[40px] items-center hover:shadow-[0_0_15px_rgba(100,73,255,0.6)] transition duration-300 flex gap-[10px] opacity-100c border-[1.5px] text-center rounded-[8px] p-[16px] bg-[rgba(236,233,255,1)] cursor-pointer">
                    <p className="w-[89px] h-[24px] opacity-100 text-[#6449FF] text-[15px] leading-[24px] font-semibold font-commissioner text-center">
                      Learn More
                    </p>
                    <div className=" text-[#6449FF] text-[15px] opacity-100 rotate-320 ">
                      <FaArrowRightLong />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className=" w-[408px] h-[136px] opacity-100 flex flex-col gap-8 items-center justify-center text-center mx-auto mt-10">
            <p className=" w-[408px] h-[56px] opacity-100 font-commissioner font-medium text-[18px] leading-[28px] tracking-[0]   text-white  ">
              Ready to Transform your Business with our Comprehensive Digital
              Services?
            </p>
            <a
              href="#formSection"
              className="w-[160px] hover:shadow-[0_0_15px_rgba(100,73,255,0.6)] transition duration-300 cursor-pointer h-[48px] opacity-100 flex items-center gap-2 rounded-lg text-[#6449FF] px-7 py-[6px] bg-white shadow-[0px_15px_55px_-5px_rgba(100,73,255,0.4)] font-commissioner font-semibold text-[16px] leading-[24px] tracking-[0] align-middle"
            >
              Contact Us
              <div className=" text-[#6449FF] text-[15px] opacity-100 rotate-320 ">
                <FaArrowRightLong />
              </div>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Courses;
