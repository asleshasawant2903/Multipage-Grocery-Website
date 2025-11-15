import React, { useState } from "react";
import meatBanner from "./assets/seafood-banner.jpg";
import { FaHeart } from "react-icons/fa6";
import { IoAdd } from "react-icons/io5";

// Card images
import img_1 from "./assets/m-1.png";
import img_2 from "./assets/m-2.png";
import img_3 from "./assets/m-3.png";
import img_4 from "./assets/m-4.png";
import img_5 from "./assets/m-5.png";

const Fruits = () => {

  // Track liked hearts
  const [likedCards, setLikedCards] = useState({});

  // Track Add-to-Cart Popup Message
  const [showMessage, setShowMessage] = useState(false);

  const cards = [
    { id: 1, name: "Beef", price: "$2.00", image: img_1 },
    { id: 2, name: "Chicken", price: "$3.00", image: img_2 },
    { id: 3, name: "Eggs", price: "$2.50", image: img_3 },
    { id: 4, name: "Salamon", price: "$2.20", image: img_4 },
    { id: 5, name: "Prawns", price: "$4.00", image: img_5 },
  ];

  // Heart Click
  const handleLike = (id) => {
    setLikedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Plus Click - Show & Auto Hide Message
  const handleclick = () => {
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
        style={{ backgroundImage: `url(${meatBanner})` }}
      >
        <h1 className="text-black px-5 py-3 bg-white bg-opacity-50 md:text-5xl text-3xl font-bold drop-shadow-lg">
  Meat And Fish 
        </h1>
      </div>

      {/* Auto Hide Message */}
      {showMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 bg-white text-orange-600 px-4 py-2 rounded-lg shadow-lg text-lg font-semibold">
          ✅ Added to cart
        </div>
      )}

      {/* Cards */}
      <div className="flex flex-wrap ml-10 gap-6  mt-10 px-4 md:px-10">
        {cards.map((item) => (
          <div
            key={item.id}
            className="sm:w-[48%] lg:w-[23%] h-[380px] bg-white  rounded-lg shadow-lg flex flex-col"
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
                onClick={handleclick}
                className="hover:text-orange-500 transition-colors duration-300 cursor-pointer"
              />
            </div>

            {/* Image & Text */}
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

export default Fruits;
