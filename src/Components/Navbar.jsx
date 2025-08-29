import React, { useState } from "react";
import Logo from "../img/logo.svg";
import { NavLink } from "react-router-dom";
import { FaAngleDown, FaArrowRightLong } from "react-icons/fa6";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="w-[1440px] h-[80px] pt-[17px] pr-[140px] pb-[17px] pl-[140px] flex gap-[10px] opacity-100 m-auto  ">
      <div className="w-[1160px]  h-[40.07px] flex justify-between opacity-100 items-center  flex-wrap  ">
        <div>
          <img
            src={Logo}
            alt="Logo"
            className="w-[82px] h-[40.07px] flex gap-[5.47px]  opacity-100  sm:w-[75px] sm:h-[36.5px] sm:flex sm:gap-[5px] sm:opacity-100"
          />
        </div>

        <div className="w-[533px] h-[40px] gap-[72px] opacity-100  sm:flex items-center hidden">
          <div className="w-[319px] h-[24px] flex gap-[57px] opacity-100 items-center ">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "w-[45px] h-[24px] opacity-100  font-nunito font-bold text-[16px] leading-[24px]  text-center text-[#6449FF]"
                  : "w-[44px] h-[24px] opacity-100 font-nunito  font-semibold  text-[16px] leading-[24px]  text-center "
              }
            >
              {" "}
              Home
            </NavLink>

            <div className="w-[85px] h-[24px]  rotate-0 opacity-100 flex ">
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  isActive
                    ? "w-[61px] h-[24px] opacity-100 font-nunito font-bold text-[16px] leading-[24px]  text-center text-[#6449FF]"
                    : "w-[61px] h-[24px] opacity-100 text-[#000018] text-[16px] leading-[24px] font-semibold font-nunito text-center "
                }
              >
                {" "}
                Services
              </NavLink>

              <div
                className="relative inline-block "
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
              >
                <button className="flex items-center gap-[1px] px-3 py-1.5 opacity-100 cursor-pointer">
                  <FaAngleDown className="relative w-[16px] h-[14px] top-[-1px] left-[-3px] cursor-pointer" />
                </button>

                {open && (
                  <div className="mt-6 bg-white border border-gray-300 rounded-md shadow-md flex-col w-[257px] h-[218px] absolute top-[12px] left-[16px] flex  opacity-100">
                    <div className="w-[225px]  m-auto flex flex-col h-[194px] opacity-100 top-[12px] left-[16px] gap-3">
                      <a
                        href="#"
                        className="w-[225px] h-[26px] text-black text-[16px] leading-[26px] font-commissioner  ml-2  mt-1  border-b border-gray-200"
                      >
                        Web Development
                      </a>
                      <a
                        href="#"
                        className="w-[225px] h-[26px] text-black text-[16px] leading-[26px] font-commissioner ml-2  border-b border-gray-200"
                      >
                        Mobile & App Development
                      </a>
                      <a
                        href="#"
                        className="w-[225px] h-[26px] text-black text-[16px] leading-[26px] font-commissioner ml-2  border-b border-gray-200"
                      >
                        AI & Machine Learning
                      </a>
                      <a
                        href="#"
                        className="w-[225px] h-[26px] text-black text-[16px] leading-[26px] font-commissioner ml-2  border-b border-gray-200"
                      >
                        DevOps
                      </a>
                      <a
                        href="#"
                        className="w-[225px] h-[26px] text-black text-[16px] leading-[26px] font-commissioner ml-2  border-b border-gray-200"
                      >
                        UI/UX Design
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "w-[72px] h-[24px] opacity-100 font-nunito font-bold text-[16px] leading-[24px]  text-center text-[#6449FF]"
                  : "w-[71px] h-[24px] opacity-100 text-[16px] leading-[24px] font-semibold font-nunito text-center text-[#000018] "
              }
            >
              {" "}
              About Us
            </NavLink>
          </div>

          <div className="w-[142px] h-[40px] items-center flex gap-[10px] opacity-100 border-[1.5px] text-center rounded-[8px] p-[16px] border-[#6449FF] cursor-pointer">
            <p className="w-[80px] h-[24px] opacity-100 text-[#6449FF] text-[15px] leading-[24px] font-semibold font-nunito text-center">
              Contact Us
            </p>
            <div className=" text-[#6449FF] text-[20px] opacity-100 rotate-320 ">
              <FaArrowRightLong />
            </div>
          </div>
        </div>
      </div>

      <div className="sm:hidden flex items-center">
        <button onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <FaTimes size={32} /> : <FaBars size={32} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-white flex flex-col gap-2 p-4 shadow-md md:hidden z-50">
          <NavLink
            to="/"
            className="text-[#000018] font-semibold py-2 border-b border-gray-200"
          >
            Home
          </NavLink>
          <div>
            <button
              onClick={() => setOpen(!open)}
              className="flex justify-between w-full py-2 text-[#000018] font-semibold border-b border-gray-200"
            >
              Services <FaAngleDown />
            </button>
            {open && (
              <div className="flex flex-col pl-4 mt-2 gap-1">
                <a href="#" className="py-1 hover:bg-gray-100 rounded">
                  Web Development
                </a>
                <a href="#" className="py-1 hover:bg-gray-100 rounded">
                  Mobile & App Development
                </a>
                <a href="#" className="py-1 hover:bg-gray-100 rounded">
                  AI & Machine Learning
                </a>
                <a href="#" className="py-1 hover:bg-gray-100 rounded">
                  DevOps
                </a>
                <a href="#" className="py-1 hover:bg-gray-100 rounded">
                  UI/UX Design
                </a>
              </div>
            )}
          </div>
          <NavLink
            to="/about"
            className="text-[#000018] font-semibold py-2 border-b border-gray-200"
          >
            About Us
          </NavLink>

          <div className="flex items-center gap-2 border border-[#6449FF] rounded-[8px] px-4 py-2 cursor-pointer text-[#6449FF]  mt-2">
            Contact Us ↗
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
