import React from 'react';
import veg from '../assets/grocery.png';

const HeroSection = () => {
  return (
    <>
      <section id = "Home" className="max-w-[1400px] mx-auto px-6 md:flex md:flex-row flex-col justify-between items-center py-10 gap-14">
        
        {/* Text */}
      <div className="md:w-1/2 w-full flex flex-col items-center md:items-start text-center md:text-left mt-[-40px]">
  <span className="bg-orange-100 mt-12 mb-[-10px] text-orange-500 text-lg px-4 py-1 rounded-full">
    Export Best Quality...
  </span>

  <h1 className="md:text-7xl text-5xl font-bold mt-6 leading-tight">
    Tasty <span className="text-orange-500">Organic</span> Fruits &{" "}
    <span className="text-orange-500">Veggies</span> In Your City
  </h1>

  <p className="text-zinc-600 mt-4 text-lg max-w-md">
    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Saepe quos
    totam repudiandae sequi omnis eum!
  </p>

  <button className="bg-orange-500 px-10 py-4 mt-6 rounded-full hover:bg-orange-400 text-white font-bold">
    Shop Now
  </button>
</div>


        {/* Image */}
        <div className="md:w-1/2 w-full  flex justify-center mt-0">
          <img 
            src={veg} 
            alt="Fresh Grocery" 
            className="md:w-full w-[370px] object-contain mt-[30px]"
          />
        </div>

      </section>
    </>
  );
};

export default HeroSection;
