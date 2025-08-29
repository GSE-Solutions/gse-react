import React from "react";
import Slider from "react-slick";
import {
  TbSquareRoundedArrowLeftFilled,
  TbSquareRoundedArrowRightFilled,
} from "react-icons/tb";
import Gradient from "../img/Gradient.svg";
import Gradient2 from "../img/Gradient-1.svg";
import { FaArrowRightLong } from "react-icons/fa6";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Michael Lee",
      position: "Founder & CEO, BrightPath Solutions",
      testimonial:
        "“Working with GSE Solutions Pvt. Ltd. was a game-changer for our startup. Their team delivered a sleek, user-friendly platform that perfectly matched our vision and helped us scale quickly.”",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      position: "CTO, Tech Innovators Inc.",
      testimonial:
        "“GSE Solutions Pvt. Ltd. transformed our digital presence with their exceptional web development and UI/UX design. Their innovative approach and commitment to excellence exceeded our expectations”",
    },
    {
      id: 3,
      name: "Ananya Sharma",
      position: "Marketing Director, Horizon Global",
      testimonial:
        "“The professionalism and creativity of GSE Solutions Pvt. Ltd. are unmatched. They not only improved our website’s performance but also elevated the overall brand experience for our customers.”",
    },
  ];

  const settings = {
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    dots: true,
    pauseOnHover: false,
    prevArrow: (
      <button className="w-[48px] h-[48px] absolute top-[240px] right-400 z-10">
        <TbSquareRoundedArrowLeftFilled className="w-[48px] h-[48px] text-[rgba(100,73,255,1)]" />
      </button>
    ),
    nextArrow: (
      <button className="w-[48px] h-[48px] absolute top-[240px] left-400 z-10">
        <TbSquareRoundedArrowRightFilled className="w-[48px] h-[48px] text-[rgba(100,73,255,1)]" />
      </button>
    ),
    appendDots: (dots) => (
      <div className="flex gap-2 mt-4 justify-center">{dots}</div>
    ),
    customPaging: (i) => (
      <button
        className={`${
          i === 0
            ? "w-[15px] h-[5px] opacity-100 rounded-[2.5px] bg-[#000018]"
            : "w-[5px] h-[5px] opacity-60 rounded-[2.5px] bg-[#000018]"
        }`}
      />
    ),
  };

  return (
    <div className="  bg-[url('/src/img/Gradient.svg')]  bg-no-repeat bg-cover mt-100">
      <div className="relative mx-auto top-40 w-[1440px] h-[950px] flex flex-col opacity-100">
        <div className="absolute top-15 left-[140px] flex flex-col gap-[56px] w-[1160px] h-[438px] opacity-100">
          <div className="w-[762px] h-[520px] absolute top-[-122px] right-230 opacity-90">
            <img
              src={Gradient}
              className="w-[380px] h-[520px] relative blur-[70px] left-300"
            />
            <img
              src={Gradient2}
              className="w-[380px] h-[520px] relative bottom-155 left-340 blur-[10px] rotate-180"
            />
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-[157px] h-[22px] font-commissioner font-medium text-[14px] text-center uppercase text-[#F545A6]">
              TESTIMONIALS
            </div>
            <div className="text-center w-[644px] h-[44px] font-montserrat font-bold text-[32px] leading-[44px] text-[#000018]">
              What Our{" "}
              <span className="text-[rgba(100,73,255,1)]"> Customers </span>{" "}
              Have To Say!
            </div>
          </div>

          <Slider {...settings}>
            {testimonials.map((t, index) => (
              <div
                key={t.id}
                className="flex  m-auto flex-col items-center justify-center  gap-2 "
              >
                <div className="w-[820px] h-[240px]  ml-58 flex items-center    ">
                  <p className="font-montserrat font-semibold text-[32px] leading-[48px] tracking-[-0.5%]  text-[#000018] text-center">
                    {t.testimonial}
                  </p>
                </div>

                <h3 className="mt-10 font-commissioner font-semibold text-[20px] leading-[27px] tracking-[0%] text-center capitalize  opacity-100 text-[#000018]">
                  {t.name}
                </h3>

                <p className="font-commissioner  font-normal text-[14px] leading-[22px] tracking-normal text-center capitalize">
                  {t.position}
                </p>
              </div>
            ))}
          </Slider>

          <div className="w-[421px] h-[108px] flex flex-col justify-center items-center mx-auto gap-[32px]">
            <p className="font-commissioner font-medium text-[18px] leading-[28px] text-center text-[#000018]">
              Want to start your journey towards Digital Success?
            </p>

            <a
              href="#formSection"
              className="w-[160px] hover:shadow-[0_0_15px_rgba(100,73,255,0.6)] transition duration-300 cursor-pointer h-[48px] flex items-center gap-2 rounded-lg text-[#6449FF] px-7 py-[6px] bg-white shadow-[0px_15px_55px_-5px_rgba(100,73,255,0.4)] font-commissioner font-semibold text-[16px] leading-[24px]"
            >
              Contact Us
              <div className="text-[#6449FF]  text-[15px]">
                <FaArrowRightLong />
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
