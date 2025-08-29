import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

const Posts = () => {
  const blogData = [
    {
      date: "AUGUST 2024",
      title: "The Future of Web Development: Trends to Watch in 2024",
      description:
        "Explore the upcoming trends and technologies shaping the future of web development. From AI integrations to programming innovations...",
    },
    {
      date: "AUGUST 2024",
      title: "Maximizing Your Mobile App's Potential: Best Practices for 2024",
      description:
        "Learn the best practices for developing and optimizing mobile apps in 2024. This post covers key strategies for enhancing user experience...",
    },
    {
      date: "AUGUST 2024",
      title: "AI and ML: Transforming Business Operations",
      description:
        "Discover how artificial intelligence and machine learning are revolutionizing business operations. This article provides insights into practical applications...",
    },
  ];
  return (
    <div className="relative m-auto top-70   w-[1440px] h-[680px] opacity-100">
      <div className="absolute  left-[140px]    w-[1160px] h-[438px] flex flex-col gap-5   opacity-100">
        <div className=" flex flex-col items-center justify-center  gap-4">
          <div className=" w-[114px] h-[22px] font-commissioner font-medium text-[14px]  text-center uppercase text-[#F545A6]">
            LATEST POSTS
          </div>
          <div className="text-center w-[412px] h-[44px] font-montserrat font-bold text-[32px] leading-[44px]   text-[#000018]">
            Updates &{" "}
            <span className="font-montserrat font-bold text-[32px] leading-[44px] tracking-[-0.5%] text-center text-[#6449FF]">
              Insights
            </span>
          </div>
          <p className="w-[582px] h-[100px] mt-2 font-commissioner font-normal text-[18px] leading-[28px]  text-center text-[#000018] opacity-100">
            Stay informed with the latest trends, tips, and news from the
            digital world. Our blog features expert insights and updates to help
            you navigate the evolving landscape of technology and digital
            solutions
          </p>
        </div>

        <div className="flex gap-[30px] w-[1160px] h-[542px]  justify-center mt-5 flex-wrap">
          {blogData.map((blog, index) => (
            <div
              key={index}
              className="w-[366px]   h-[542px] rounded-[12px] bg-white shadow-[0_15px_55px_-5px_rgba(0,0,24,0.1)]"
            >
              <div className="w-[326px] h-[186px] rounded-[8px] bg-[#bfbfbf] relative top-[20px] left-[20px]"></div>
              <div className="flex flex-col mt-12 gap-1  ml-5">
                <p className="w-[93px] h-[22px] text-[14px] font-medium uppercase font-commissioner  text-[#f545a6] leading-[22px">
                  {blog.date}
                </p>
                <h3 className="text-[20px] leading-[28px] tracking-[-0.2%] font-bold font-montserrat">
                  {blog.title}
                </h3>
                <p className="w-[326px] h-[78px] text-[16px] leading-[26px] text-[#52526B] font-normal">
                  {blog.description}
                </p>
              </div>

              <div>
                <div className="w-[149px] mt-12   ml-5 h-[40px] items-center flex gap-[10px] opacity-100  text-center rounded-[8px] p-[16px] bg-[rgba(236,233,255,1)] cursor-pointer">
                  <p className="w-[89px] h-[24px] opacity-100 text-[#6449FF] text-[15px] leading-[24px] font-semibold font-commissioner text-center">
                    Read More
                  </p>
                  <div className=" text-[#6449FF] text-[15px] opacity-100 rotate-320 ">
                    <FaArrowRightLong />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Posts;
