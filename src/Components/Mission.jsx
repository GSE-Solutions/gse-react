import React from "react";
import Light from "../img/light.svg";
import Group from "../img/Group.svg";
import illustrate from "../img/illustration.svg";

const Mission = () => {
  return (
    <div className="relative m-auto top-60 w-[1440px] h-[680px] opacity-100">
      <div className="absolute  left-[140px]    w-[1160px] h-[438px]    opacity-100">
        <div className=" flex flex-col items-center justify-center  gap-2">
          <div className=" w-[114px] h-[22px] font-commissioner font-medium text-[14px]  text-center uppercase text-[#F545A6]">
            OUR MISSION
          </div>
          <div className="text-center w-[412px] h-[44px] font-montserrat font-bold text-[32px] leading-[44px]   text-[#000018]">
            Innovate. Grow. Succeed
          </div>
          <p className="w-[894px] h-[56px] font-commissioner font-normal text-[18px] leading-[28px] tracking-[0] text-center text-[#000018] opacity-100">
            At GSE Solutions, our objective is to empower businesses by
            delivering innovative technical solutions that cater to the dynamic
            needs of the modern world
          </p>
        </div>

        <div className="w-[1160px] h-[248px] flex gap-41 mt-13  opacity-100">
          <div className="flex flex-col gap-2 relative">
            <h1 className="w-[273px] h-[36px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-[#000018] opacity-100">
              Innovation
            </h1>
            <p className="w-[279px] h-[72px] font-commissioner font-normal text-[16px] leading-[24px]  text-[#000018] opacity-100 ">
              Constantly pushing the boundaries of technology to transform your
              ideas into tangible products
            </p>
            <img
              src={Light}
              alt="Light"
              className="absolute top-[165px]  left-[200px] w-[88px] h-[88px] opacity-100"
            />
          </div>

          <div className="flex flex-col gap-2 relative">
            <h1 className="w-[273px] h-[36px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-[#000018] opacity-100">
              Success
            </h1>
            <p className="w-[279px] h-[72px] font-commissioner font-normal text-[16px] leading-[24px]  text-[#000018] opacity-100">
              Focused on delivering measurable results that contribute to your
              business success
            </p>
            <img
              src={illustrate}
              alt="illustrate"
              className="absolute top-[159px]  left-[190px] w-[88px] h-[88px] opacity-100"
            />
          </div>

          <div className="flex flex-col gap-2 relative">
            <h1 className="w-[273px] h-[36px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-[#000018] opacity-100">
              Growth
            </h1>
            <p className="w-[279px] h-[72px] font-commissioner font-normal text-[16px] leading-[24px]  text-[#000018] opacity-100">
              Partnering with you to ensure sustainable business growth through
              technical transformation
            </p>
            <img
              src={Group}
              alt="group"
              className="absolute top-[160px]  left-[190px] w-[88px] h-[88px] opacity-100"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mission;
