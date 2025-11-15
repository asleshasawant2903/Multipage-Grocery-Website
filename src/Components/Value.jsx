import React from "react";
import { FaHeart } from "react-icons/fa";
import { FaLeaf } from "react-icons/fa6";
import { TbPlant } from "react-icons/tb";
import { MdHealthAndSafety } from "react-icons/md";
import backket from "../assets/grocery.png";

const list = [
  {
    id: 1,
    title: "Freshness Guaranteed",
    icon: <FaHeart />,
    para: "We ensure the freshest ingredients in every meal.",
  },
  {
    id: 2,
    title: "Organic & Natural",
    icon: <FaLeaf />,
    para: "We maintain organic quality across all our products.",
  },
  {
    id: 3,
    title: "Eco Friendly",
    icon: <TbPlant />,
    para: "We care for sustainability and the environment.",
  },
  {
    id: 4,
    title: "Health & Safety",
    icon: <MdHealthAndSafety />,
    para: "We prioritize health and safety in everything we deliver.",
  },
];

const Value = () => {
  return (
    <section id="values" className="max-w-[1400px] mx-auto px-10 py-20 mt-16">
      {/* Title */}
      <div className="flex justify-center items-center mb-14">
        <span className="font-bold text-orange-500 md:text-5xl text-3xl">Our&nbsp;</span>
        <h1 className="md:text-5xl text-3xl font-bold">Values</h1>
      </div>

      {/* 3 Columns → Left Values | Image | Right Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">

        {/* Left 2 Values */}
        <div className="flex flex-col gap-12">
          {list.slice(0, 2).map((item) => (
            <div key={item.id} className="flex items-start gap-6">
              <div className="min-w-[56px] h-14 flex justify-center items-center text-2xl rounded-full bg-orange-500 text-white">
                {item.icon}
              </div>

              <div>
                <h3 className="font-bold text-2xl md:text-3xl">{item.title}</h3>
                <p className="mt-2 text-gray-600 text-base">{item.para}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Middle Image */}
        <div className="flex justify-center">
          <img src={backket} className="w-[350px]" alt="Fresh Fruits" />
        </div>

        {/* Right 2 Values */}
        <div className="flex flex-col gap-12">
          {list.slice(2, 4).map((item) => (
            <div key={item.id} className="flex items-start gap-6">
              <div className="min-w-[56px] h-14 flex justify-center items-center text-2xl rounded-full bg-orange-500 text-white">
                {item.icon}
              </div>

              <div>
                <h3 className="font-bold text-2xl md:text-3xl">{item.title}</h3>
                <p className="mt-2 text-gray-600 text-base">{item.para}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Value;
