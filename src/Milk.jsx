import React, { useState } from "react";
import milkBanner from "./assets/dairy-banner.jpg";
import { FaHeart } from "react-icons/fa6";
import { IoAdd } from "react-icons/io5";

// Card images
import img__1 from "./assets/mb_1.png";
import img__2 from "./assets/mb_2.png";
import img__3 from "./assets/mb_3.png";
import img__4 from "./assets/mb_4.png";
import img__5 from "./assets/mb_5.png";
import img__6 from "./assets/mb_6.png";
import img__7 from "./assets/mb_7.png";

const Meat = () => {

  const [likedCards, setLikedCards] = useState({}); 
  const [showMessage, setShowMessage] = useState(false); // Added popup state

  const cards = [
    { id: 1, name: "Salted Butter", price: "$5.00", image: img__1 },
    { id: 2, name: "Chesse", price: "$8.50", image: img__2 },
    { id: 3, name: "Milk", price: "$7.00", image: img__3 },
    { id: 4, name: "Slice Cheese", price: "$9.00", image: img__4 },
    { id: 5, name: "Tofu", price: "$10.00", image: img__5 },
    { id: 6, name: "Cream Dip", price: "$11.50", image: img__6 },
    { id: 7, name: "Mayonises", price: "$12.00", image: img__7 },
  ];

  const handleLike = (id) => {
    setLikedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleClick = () => {
    setShowMessage(true);
    setTimeout(() => {
      setShowMessage(false);
    }, 1500);
  };

  return (
    <>
      {/* Banner */}
      <div
        className="w-full h-[400px] flex items-center justify-center mt-[-80px] bg-cover bg-center"
        style={{ backgroundImage: `url(${milkBanner})` }}
      >
        <h1 className="text-black px-5 py-3 bg-white bg-opacity-50 md:text-5xl text-3xl font-bold drop-shadow-lg">
         Dairy And Cheese
        </h1>
      </div>

      {/* Auto Hide Message */}
      {showMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 bg-white text-orange-600 px-4 py-2 rounded-lg shadow-lg text-lg font-semibold">
          ✅ Added to cart
        </div>
      )}

      {/* Cards */}
      <div className="flex flex-wrap ml-10 gap-6 mt-10 px-4 md:px-10">
        {cards.map((item) => (
          <div
            key={item.id}
            className="sm:w-[48%] lg:w-[23%] h-[380px] bg-white border rounded-lg shadow-lg flex flex-col"
          >
            {/* Icons */}
            <div className="flex justify-between px-3 py-3 text-2xl">
              <FaHeart
                onClick={() => handleLike(item.id)}
                className={`transition-colors duration-300 cursor-pointer ${
                  likedCards[item.id] ? "text-red-500" : "text-gray-400"
                }`}
              />
              <IoAdd
                onClick={handleClick}
                className="hover:text-orange-500 transition-colors duration-300 cursor-pointer"
              />
            </div>

            {/* Image & details */}
            <div className="flex flex-col items-center mt-2">
              <img
                src={item.image}
                className="w-[180px] h-[180px] object-contain"
                alt={item.name}
              />
              <h3 className="text-2xl font-bold mt-2">{item.name}</h3>
              <h3 className="text-xl font-semibold text-gray-700 mt-1">
                {item.price}
              </h3>
              <button className="py-2 px-8 bg-orange-500 mt-3 hover:bg-orange-400 font-bold text-1xl rounded-lg">
                Shop now
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Meat;
