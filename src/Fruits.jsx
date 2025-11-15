import React, { useState } from 'react';
import fruitsBanner from './assets/fruits-banner.jpg';
import { FaHeart } from "react-icons/fa6";
import { IoAdd } from "react-icons/io5";

// Images for cards
import img1 from './assets/1.png';
import img3 from './assets/3.png';
import img4 from './assets/4.png';
import img5 from './assets/5.png';
import img6 from './assets/6.png';
import img8 from './assets/8.png';
import img9 from './assets/9.png';
import img10 from './assets/10.png';
import img11 from './assets/11.png';
import img12 from './assets/12.png';

const Fruits = () => {

  // Track which hearts are liked
  const [likedCards, setLikedCards] = useState({});

  // Show message state
  const [showMessage, setShowMessage] = useState(false);

  const cards = [
    { id: 1, name: 'Banana', price: '$2.00', image: img1 },
    { id: 2, name: 'Apple', price: '$3.00', image: img8 },
    { id: 3, name: 'Grapes', price: '$2.50', image: img3 },
    { id: 4, name: 'Orange', price: '$2.20', image: img4 },
    { id: 5, name: 'Mango', price: '$4.00', image: img5 },
    { id: 6, name: 'Pineapple', price: '$3.50', image: img6 },
    { id: 8, name: 'Blueberry', price: '$4.50', image: img8 },
    { id: 9, name: 'Papaya', price: '$3.20', image: img9 },
    { id: 10, name: 'Kiwi', price: '$3.80', image: img10 },
    { id: 11, name: 'Watermelon', price: '$6.00', image: img11 },
    { id: 12, name: 'Peach', price: '$4.00', image: img12 },
  ];

  // Toggle like state
  const handleLike = (id) => {
    setLikedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Plus button click - show popup message auto hide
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
        style={{ backgroundImage: `url(${fruitsBanner})` }}
      >
        <h1 className="text-black px-5 py-3 bg-white bg-opacity-50 md:text-5xl text-3xl font-bold drop-shadow-lg">
          Fruits and Vegetables
        </h1>
      </div>

      {/* Auto Dismiss Message */}
      {showMessage && (
        <div className="fixed top-5 left-1/2 bg-white text-orange-600 px-4 py-2 rounded-lg shadow-lg text-lg">
          ✅ Added to cart
        </div>
      )}

      {/* Cards */}
      <div className="flex flex-wrap ml-10 gap-6 mt-10 px-4">
        {cards.map((item) => (
          <div
            key={item.id}
            className="sm:w-[48%] lg:w-[23%] h-[380px] bg-white border rounded-lg mt-11 shadow-lg"
          >
            {/* Icons */}
            <div className="flex justify-between px-2 py-3 font-bold text-2xl">
              <FaHeart
                onClick={() => handleLike(item.id)}
                className={`cursor-pointer transition-colors duration-300 ${
                  likedCards[item.id] ? "text-red-500" : "text-gray-400"
                }`}
              />
              <IoAdd
                onClick={handleclick}
                className="hover:text-orange-500 transition-colors duration-300 cursor-pointer"
              />
            </div>

            {/* Image and details */}
            <div className="flex flex-col items-center">
              <img src={item.image} className="w-[200px]" alt={item.name} />
              <h3 className="text-2xl font-bold">{item.name}</h3>
              <h3 className="text-2xl font-bold">{item.price}</h3>
              <button className="py-2 px-8 border-dotted bg-orange-500 mt-3 hover:bg-orange-400 font-bold text-1xl rounded-lg">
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
