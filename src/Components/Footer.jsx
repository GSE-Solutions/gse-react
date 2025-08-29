import React from "react";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa6";
import { RiSendPlaneFill } from "react-icons/ri";
import logo from "../img/logo.svg";
import Phone from "../img/PhoneCall.svg";
import Envelope from "../img/Envelope.svg";

const Footer = () => {
  return (
    <div className="  h-[400px] relative border top-[400px]">
      <div className="w-[1165px] h-[278px]  mx-auto relative top-[56px]   backdrop-blur-[500px]">
        <div className="flex gap-20">
          <div className="flex flex-col gap-10 w-[264px] h-[238.21px] ">
            <img src={logo} className="w-19 " />
            <p className="text-[14px] leading-[22px] text-[#000018] font-normal font-commissioner">
              Innovate.Grow.Succeed
            </p>
            <div className="flex gap-1">
              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                className="w-[150px] h-[40px] flex gap-2 rounded-lg border border-[rgba(0,0,24,0.15)]  text-[14px] leading-[20px] font-normal font-commissioner p-2"
              />
              <RiSendPlaneFill className="w-[48px] h-[40px]  bg-[rgba(0,0,24,1)] p-3 text-white rounded-[8px]  text-[80px] backdrop-blur-[4px]" />
            </div>
            <div className="flex gap-9">
              <FaFacebookF className="w-6 h-6" />
              <FaLinkedinIn className="w-6 h-6" />
              <FaTwitter className="w-6 h-6" />
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="text-[16px] leading-[24px] font-medium font-commissioner  text-[#000018] px-3 py-2 rounded">
              Services
            </h1>
            <a
              href="#"
              className=" text-[14px] leading-[20px] font-normal font-commissioner text-[#000018]"
            >
              Web Development
            </a>
            <a
              href="#"
              className=" text-[14px] leading-[20px] font-normal font-commissioner text-[#000018]"
            >
              Mobile & App Development
            </a>
            <a
              href="#"
              className=" text-[14px] leading-[20px] font-normal font-commissioner text-[#000018]"
            >
              AI& Machine Learning
            </a>
            <a
              href="#"
              className=" text-[14px] leading-[20px] font-normal font-commissioner text-[#000018]"
            >
              DevOps
            </a>
            <a
              href="#"
              className=" text-[14px] leading-[20px] font-normal font-commissioner text-[#000018]"
            >
              UI/UX Design
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="text-[16px] leading-[24px] font-medium font-commissioner  text-[#000018] px-3 py-2 rounded">
              Company
            </h1>
            <a
              href="#"
              className=" text-[14px] leading-[20px] font-normal font-commissioner text-[#000018]"
            >
              About Us
            </a>
            <a
              href="#"
              className=" text-[14px] leading-[20px] font-normal font-commissioner text-[#000018]"
            >
              Contact Us
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="text-[16px] leading-[24px] font-medium font-commissioner  text-[#000018] px-3 py-2 rounded">
              Help
            </h1>
            <a
              href="#"
              className=" text-[14px] leading-[20px] font-normal font-commissioner text-[#000018]"
            >
              Terms & Conditions
            </a>
            <a
              href="#"
              className=" text-[14px] leading-[20px] font-normal font-commissioner text-[#000018]"
            >
              FAQ
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="text-[16px] leading-[24px] font-medium font-commissioner  text-[#000018] px-3 py-2 rounded">
              Contact
            </h1>
            <div className="flex">
              <img src={Phone} alt="pic" />
              <p className=" text-[14px] leading-[20px] font-normal font-commissioner text-[#000018]">
                +91 9051200800
              </p>
            </div>
            <div className="flex">
              <img src={Envelope} alt="pic" />
              <p className=" text-[14px] leading-[20px] font-normal font-commissioner text-[#000018]">
                {" "}
                info@gsesolutions.com
              </p>
            </div>
            <div className="flex flex-col mt-1">
              <div className=" text-[14px] leading-[20px] font-normal font-commissioner text-[#000018]">
                Umaid Vilas, Cantt Area,
              </div>
              <div className=" text-[14px] leading-[20px] font-normal font-commissioner text-[#000018]">
                Jodhpur,Rajasthan - 342006
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Footer;
