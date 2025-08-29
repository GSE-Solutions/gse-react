import React from "react";
import award from "../img/Award.svg";
import puzzle from "../img/Puzzle.svg";
import handshake from "../img/Hands.svg";
import light2 from "../img/Light2.svg";
import verify from "../img/Verify.svg";

const Values = () => {
  return (
    <div className="relative mx-auto top-60  w-[1440px] h-[680px]  opacity-100">
      <div className="absolute  left-[140px] top-35 flex flex-col gap-[56px]  w-[1160px] h-[438px]    opacity-100">
        <div className=" flex flex-col items-center justify-center  gap-2">
          <div className=" w-[157px] h-[22px] font-commissioner font-medium text-[14px]  text-center uppercase text-[#F545A6]">
            OUR CORE VALUES
          </div>
          <div className="text-center w-[472px] h-[44px] font-montserrat font-bold text-[32px] leading-[44px]   text-[#000018]">
            Why Choose <span className="text-[rgba(100,73,255,1)]"> GSE </span>{" "}
            Solutions?
          </div>
          <p className="w-[450px] h-[56px] font-commissioner font-normal text-[18px] leading-[28px] tracking-[0] text-center text-[#000018] opacity-100">
            What sets us apart and why our clients trust us to drive their
            digital success
          </p>
        </div>

        <div>
          <div className="w-[1159px] h-[194px]  opacity-100 flex gap-16 justify-center  mt-10">
            <div className="w-[187px] h-[186px] opacity-100 flex flex-col justify-center items-center gap-2">
              <img
                src={light2}
                className="w-16 h-16 opacity-100 rounded-[12px]  "
              />
              <div className="w-[135px] h-[36px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-center text-[rgba(0,0,24,1)]">
                Innovation
              </div>
              <p className="w-[187px] h-[52px] font-commissioner font-normal text-[16px] leading-[26px] tracking-[0] text-center text-[#000018]">
                Constantly Pushing Technological Boundaries
              </p>
            </div>
            <div className="w-[187px] h-[186px] opacity-100 flex flex-col justify-center items-center gap-2">
              <img
                src={award}
                className="w-16 h-16 opacity-100 rounded-[12px]"
              />
              <div className="w-[177px] h-[36px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-center text-[rgba(0,0,24,1)]">
                Excellence
              </div>
              <p className="w-[177px] h-[52px] font-commissioner font-normal text-[16px] leading-[26px] tracking-[0] text-center text-[#000018]">
                Dedicated to Delivering Unmatched Quality
              </p>
            </div>

            <div className="w-[187px] h-[186px] opacity-100 flex flex-col justify-center items-center ">
              <img
                src={handshake}
                className="w-16 h-16 opacity-100 rounded-[12px] "
              />
              <div className="w-[199px] h-[80px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-center text-[rgba(0,0,24,1)]">
                Client-Centric Approach
              </div>
              <p className="w-[199px] h-[26px] font-commissioner font-normal text-[16px] leading-[26px] tracking-[0] text-center text-[#000018]">
                Your Success is Our Priority
              </p>
            </div>

            <div className="w-[187px] h-[186px] opacity-100 flex flex-col justify-center items-center gap-2">
              <img
                src={verify}
                className="w-16 h-16 opacity-100 rounded-[12px]"
              />
              <div className="w-[108px] h-[36px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-center text-[rgba(0,0,24,1)]">
                Integrity
              </div>
              <p className="w-[170px] h-[52px] font-commissioner font-normal text-[16px] leading-[26px] tracking-[0] text-center text-[#000018]">
                Building Trust Through Transparency
              </p>
            </div>

            <div className="w-[187px] h-[186px] opacity-100 flex flex-col justify-center items-center gap-2">
              <img
                src={puzzle}
                className="w-16 h-16 opacity-100 rounded-[12px] "
              />
              <div className="w-[170px] h-[36px] font-montserrat font-bold text-[24px] leading-[36px] tracking-[-0.5%] text-center text-[rgba(0,0,24,1)]">
                Collaboration
              </div>
              <p className="w-[170px] h-[52px] font-commissioner font-normal text-[16px] leading-[26px] tracking-[0] text-center text-[#000018]">
                Achieving Success Together, Always
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Values;
