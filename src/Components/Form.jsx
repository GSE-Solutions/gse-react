import React from "react";
import FormPic from "../img/FormPic.svg";
import { useForm, ValidationError } from "@formspree/react";

const Form = () => {
  const [state, handleSubmit] = useForm("xvgbgpla");
  if (state.succeeded) {
    alert("Form Submitted");
  }

  return (
    <div
      id="formSection"
      className="w-full h-[886px]  relative top-55  opacity-100 gap-[10px] pt-[108px] pr-[140px] pb-[108px] pl-[140px] rotate-0"
    >
      <div className="w-[1160px] h-[670px]  mt-24 opacity-100 rotate-0 mx-auto shadow-[0px_15px_55px_-5px_rgba(100,73,255,0.1)]">
        <div className="w-[428px] h-[529px]  absolute top-[69.5px] left-[72px] opacity-100 flex flex-col gap-10 rotate-0">
          <div className="flex flex-col gap-3">
            <h1 className="font-commissioner font-medium text-[13px] leading-[18.2px] tracking-[2px] align-middle uppercase w-[101px] h-[19px] text-[#F545A6] opacity-100 rotate-0">
              {" "}
              CONTACT US
            </h1>
            <h2 className="font-montserrat font-bold text-[32px] leading-[44px] tracking-[-0.5%] align-middle w-[286px] h-[44px] text-[#14133B] opacity-100 rotate-0">
              Request A Quote
            </h2>
            <p className="font-commissioner font-normal text-[18px] leading-[28px] tracking-normal align-middle w-[416px] h-[28px]   text-[#14133B] opacity-100 rotate-0">
              Reach out to us by providing your details
            </p>
          </div>
          <div>
            <img src={FormPic} className="w-[394.793px] h-[321px] " />
          </div>
        </div>
        <div className="w-[529px] h-[604px] absolute top-[32px] left-[567px] opacity-100 gap-[10px]  rotate-0 ">
          <form onSubmit={handleSubmit} className="space-y-6 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="font-commissioner font-medium text-[14px] leading-[22px] tracking-[0%] align-middle text-[#666674]">
                  Name (*)
                </label>
                <input
                  type="text"
                  className="w-[242px] p-2 h-[48px] rounded-[8px] border border-[rgba(0,0,24,0.15)] mt-3 opacity-100"
                  name="name"
                />{" "}
                <ValidationError
                  prefix="name"
                  field="name"
                  errors={state.errors}
                />
              </div>
              <div>
                <label className="font-commissioner font-medium text-[14px] leading-[22px] tracking-[0%] align-middle text-[#666674]">
                  Company Name (*)
                </label>
                <input
                  type="text"
                  className="w-[242px] h-[48px] p-2 rounded-[8px] border border-[rgba(0,0,24,0.15)] mt-3 opacity-100"
                  name="name"
                />
                <ValidationError
                  prefix="name"
                  field="name"
                  errors={state.errors}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="font-commissioner font-medium text-[14px] leading-[22px] tracking-[0%] align-middle text-[#666674]">
                  Email (*)
                </label>
                <input
                  type="email"
                  className="w-[242px] p-2 h-[48px] rounded-[8px] border border-[rgba(0,0,24,0.15)] mt-3 opacity-100"
                  name="email"
                />{" "}
                <ValidationError
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                />
              </div>
              <div>
                <label className="font-commissioner font-medium text-[14px] leading-[22px] tracking-[0%] align-middle text-[#666674]">
                  Phone (*)
                </label>
                <input
                  type="tel"
                  className="w-[242px] h-[48px] p-2 rounded-[8px] border border-[rgba(0,0,24,0.15)] mt-3 opacity-100"
                  name="number"
                />{" "}
                <ValidationError
                  prefix="number"
                  field="number"
                  errors={state.errors}
                />
              </div>
            </div>

            <div>
              <label className="font-commissioner font-medium text-[14px] leading-[22px] tracking-[0%] align-middle text-[#666674]">
                Which ServiceNow services do you need? (*)
              </label>
              <select
                name="service"
                className="w-[519px] font-commissioner p-3  font-medium text-[14px] leading-[22px] tracking-[0%] align-middle text-[#666674]  h-[48px] rounded-[8px] border border-[rgba(0,0,24,0.15)] mt-3 opacity-100"
              >
                <option className="font-commissioner font-medium text-[14px] leading-[22px] tracking-[0%] align-middle text-[#666674]">
                  Select Service
                </option>
                <option className="font-commissioner font-medium text-[14px] leading-[22px] tracking-[0%] align-middle text-[#666674]">
                  Web Development
                </option>
                <option className="font-commissioner font-medium text-[14px] leading-[22px] tracking-[0%] align-middle text-[#666674]">
                  Mobile & App Development
                </option>
                <option className="font-commissioner font-medium text-[14px] leading-[22px] tracking-[0%] align-middle text-[#666674]">
                  AI & Machine Development
                </option>
                <option className="font-commissioner font-medium text-[14px] leading-[22px] tracking-[0%] align-middle text-[#666674]">
                  DevOps
                </option>
                <option className="font-commissioner font-medium text-[14px] leading-[22px] tracking-[0%] align-middle text-[#666674]">
                  UI/UX Design
                </option>
              </select>
            </div>

            <div>
              <label className="font-commissioner font-medium text-[14px] leading-[22px] tracking-[0%] align-middle text-[#666674]">
                Your Message (*)
              </label>
              <textarea
                name="message"
                rows="4"
                className="font-commissioner  p-2 rounded-[8px] border border-[rgba(0,0,24,0.15)] mt-3 opacity-100 w-[519px] h-[112px] font-medium text-[14px] leading-[22px] tracking-[0%] align-middle text-[#666674]"
              ></textarea>{" "}
              <ValidationError
                prefix="message"
                field="message"
                errors={state.errors}
              />
            </div>

            <button
              type="submit"
              className="w-[519px] font-commissioner hover:shadow-[0_0_15px_rgba(100,73,255,0.6)]  duration-300 text-[16px] leading-[24px] tracking-[0%] align-middle bg-[rgba(0,0,24,1)] text-white font-semibold py-3 rounded-md hover:bg-[#1a1b48] transition"
            >
              Get a Free Quote
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Form;
