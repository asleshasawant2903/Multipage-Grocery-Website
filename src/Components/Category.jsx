import React from 'react';
import milk from '../assets/dairy-and-eggs.png';
import meat from '../assets/meat-and-seafood.png';
import fruits from '../assets/fruits-and-veggies.png';
import { Link } from "react-router-dom";

const Category = () => {
  return (
    <>
      <section id="category" className="max-w-[1400px] mx-auto px-10 py-20 mt-11">
        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="md:text-5xl text-3xl font-bold">
            <span className="text-orange-500">Shop </span>
            By Category
          </h1>
        </div>

        {/* Cards with Flex */}
        <div className="flex md:flex-row flex-col md:justify-between justify-center items-center gap-10">
          {/* Card 1 */}
          <div className="flex-1 md:max-w-[380px] w-[350px] border hover:border-orange-500 rounded-xl text-center p-6 shadow-xl hover:scale-105 transition duration-300 flex flex-col justify-between">
            <img src={milk} alt="Dairy and Eggs" className="w-80 h-40 object-contain mx-auto" />
            <div>
              <h2 className="font-bold mt-5 text-2xl">Dairy & Eggs</h2>
              <p className="text-base font-medium mt-2">
                Fresh dairy and egg products sourced directly from trusted farms.
              </p>
            </div>
            <Link
              to="/Milk"
              className="bg-orange-500 px-8 py-2 mt-5 rounded-full text-white font-bold hover:bg-orange-600 transition"
            >
              See More
            </Link>
          </div>

          {/* Card 2 */}
          <div className="flex-1 md:max-w-[380px] w-[350px] border hover:border-orange-500 rounded-xl text-center p-6 shadow-xl hover:scale-105 transition duration-300 flex flex-col justify-between">
            <img src={meat} alt="Meat and Seafood" className="w-80 h-40 object-contain mx-auto" />
            <div>
              <h2 className="font-bold mt-5 text-2xl">Meat & Seafood</h2>
              <p className="text-base font-medium mt-2">
                High-quality meat and seafood freshly cut and packed.
              </p>
            </div>
            <Link
              to="/Meat"
              className="bg-orange-500 px-8 py-2 mt-5 rounded-full text-white font-bold hover:bg-orange-600 transition"
            >
              See More
            </Link>
          </div>

          {/* Card 3 */}
          <div className="flex-1 md:max-w-[380px] w-[350px] border hover:border-orange-500 rounded-xl text-center p-6 shadow-xl hover:scale-105 transition duration-300 flex flex-col justify-between">
            <img src={fruits} alt="Fruits and Veggies" className="w-80 h-40 object-contain mx-auto" />
            <div>
              <h2 className="font-bold mt-5 text-2xl">Fruits & Veggies</h2>
              <p className="text-base font-medium mt-2">
                Fresh and organic fruits and vegetables delivered to your doorstep.
              </p>
            </div>
            <Link
              to="/Fruits"
              className="bg-orange-500 px-8 py-2 mt-5 rounded-full text-white font-bold hover:bg-orange-600 transition"
            >
              See More
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Category;
