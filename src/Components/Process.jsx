import React from 'react'
import { TbCircleNumber1Filled, TbCircleNumber2Filled, TbCircleNumber3Filled, TbCircleNumber4Filled } from "react-icons/tb";
import { FaTruck } from "react-icons/fa";
import { RiPlantLine } from "react-icons/ri";
import { MdFactory } from "react-icons/md";
import { CiMedal } from "react-icons/ci";

const steps = [
  {
    id: 1,
    number: <TbCircleNumber1Filled />,
    title: "Sourcing",
    para: "We source directly from trusted farms.",
    icon: <RiPlantLine />,
  },
  {
    id: 2,
    number: <TbCircleNumber2Filled />,
    title: "Processing",
    para: "Processed in certified facilities.",
    icon: <MdFactory />,
  },
  {
    id: 3,
    number: <TbCircleNumber3Filled />,
    title: "Quality Check",
    para: "Strict quality standards maintained.",
    icon: <CiMedal />,
  },
  {
    id: 4,
    number: <TbCircleNumber4Filled />,
    title: "Delivered",
    para: "Fast & fresh delivery to your home.",
    icon: <FaTruck />,
  },
];

const Process = () => {

  return (
    <section id="process" data-aos="fade-right" className="max-w-[1400px] mx-auto px-10 mt-[100px]">

      {/* Heading */}
      <div className="flex justify-center items-center">
        <span className="font-bold text-orange-500 md:text-5xl text-3xl">Our </span>
        <h1 className="md:text-5xl text-3xl font-bold ml-2">Process</h1>
      </div>

      {/* Steps: Fixed Row */}
      <div className="md:flex justify-center md:gap-28 md:mt-32">

        {steps.map((item) => (
          <div key={item.id} className="flex flex-col items-center text-center">

            {/* Number */}
            <span className="md:w-20 w-16 h-16 md:h-20 md:text-6xl text-3xl mt-[80px] bg-zinc-800 flex rounded-full justify-center items-center text-white outline outline-[3px] outline-offset-4 outline-zinc-800 outline-dashed">
              {item.number}
            </span>

            {/* Icon + Text */}
            <div className="mt-6 flex flex-col items-center ">
              <div className="flex flex-col items-center gap-4">
                <div className="md:h-[80px] h-[60px] w-[60px] md:w-[80px] rounded-full bg-orange-500 flex justify-center items-center md:text-3xl text-2xl text-white">
                  {item.icon}
                </div>

                <div className="text-center sm:mt-[-15px] ">
                  <h4 className="md:text-3xl text-3xl font-bold ">{item.title}</h4>
                  <p className="md:text-lg text-1xl font-medium text-zinc-600 max-w-[250px] md:mt-2">
                    {item.para}
                  </p>
                </div>
              </div>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
};

export default Process;
