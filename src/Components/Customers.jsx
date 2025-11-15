import React, { useRef, useState } from "react";
import img1 from "../assets/customer1.jpg";
import img2 from "../assets/customer2.jpg";
import img3 from "../assets/customer3.jpg";
import img5 from "../assets/customer5.jpg";
import { FaCaretLeft, FaCaretRight } from "react-icons/fa";

const Customers = () => {
  const scrollRef = useRef(null);
  const [selectedCard, setSelectedCard] = useState(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  const cardsData = [
    {
      img: img1,
      name: "Devid Sood",
      title: "Chef",
      text: "I am really impressed with this product. The quality feels premium and it performs exactly as described. The delivery was quick and the packaging was secure. Overall, a very smooth shopping experience and I’m happy with my purchase.",
    },
    {
      img: img2,
      name: "Angela Roy",
      title: "Food Expert",
      text: "This product turned out much better than I expected. The material is strong and durable, and you can tell a lot of care went into making it. I’ve been using it daily and it has been working perfectly. Definitely worth the money.",
    },
    {
      img: img3,
      name: "John Robert",
      title: "Customer",
      text: "I had a great experience ordering this. The product looks exactly like the pictures and the finish is very clean. Customer service was also helpful when I had a small query. I will surely recommend this to others.",
    },
    {
      img: img1,
      name: "Paul Walker",
      title: "Manager",
      text: "This product is exactly what I was looking for. It arrived on time and was packaged securely. The performance is smooth and the overall finish looks premium. I am satisfied with the value it provides for the price.",
    },
    {
      img: img5,
      name: "Sarah Khan",
      title: "Nutritionist",
      text: "I tried this product after hearing good feedback, and I can say it was worth it. The quality is impressive and it looks just like the pictures. It has made things much easier for me.",
    },
    {
      img: img3,
      name: "James White",
      title: "Chef",
      text: "This product is exactly what I was looking for. It arrived on time and was packaged securely. The performance is smooth and the overall finish looks premium.",
    },
  ];

  return (
    <>
      <div
        id="customers"
        data-aos="fade-right"
        className="max-w-[1400px] mx-auto px-5 sm:px-10 flex flex-col"
      >
        {/* Section Title */}
        <div className="flex justify-center items-center mt-[80px] sm:mt-[100px]">
          <h1 className="font-bold text-orange-500 text-3xl sm:text-5xl">
            Our{" "}
            <span className="text-black text-3xl sm:text-5xl font-bold">
              Customer
            </span>
          </h1>
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-end gap-5 sm:gap-7 mt-5 mr-2">
          <div
            onClick={scrollLeft}
            className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-orange-500 border border-orange-600 text-white rounded-md cursor-pointer"
          >
            <FaCaretLeft />
          </div>
          <div
            onClick={scrollRight}
            className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-orange-500 border border-orange-600 text-white rounded-md cursor-pointer"
          >
            <FaCaretRight />
          </div>
        </div>

        {/* Scroll Cards */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-scroll hide-scrollbar scroll-smooth pb-5"
        >
          {cardsData.map((card, index) => (
            <div
              key={index}
              onClick={() => setSelectedCard(card)}
              className="cursor-pointer border bg-gray-200 rounded-lg w-[300px] sm:w-[380px] md:w-[425px] h-auto sm:h-[260px] mt-[40px] shrink-0 transition hover:scale-105 duration-300 p-5"
            >
              {/* Card Header */}
              <div className="flex items-center gap-4 sm:gap-5">
                <img
                  src={card.img}
                  className="w-[70px] h-[70px] sm:w-[80px] sm:h-[80px] rounded-full border-4 border-orange-500 object-cover"
                  alt="profile"
                />
                <div className="flex flex-col">
                  <h3 className="font-bold text-xl sm:text-2xl">
                    {card.name}
                  </h3>
                  <p className="font-semibold text-sm sm:text-lg">
                    {card.title}
                  </p>
                </div>
              </div>

              {/* Card Text */}
              <p className="mt-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedCard && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="bg-white rounded-lg p-6 sm:p-8 w-[90%] sm:w-[450px] shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedCard.img}
              className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] rounded-full border-4 border-orange-500 mx-auto object-cover"
              alt="profile"
            />
            <h2 className="text-2xl sm:text-3xl font-bold text-center mt-4">
              {selectedCard.name}
            </h2>
            <p className="text-center text-gray-600 mt-1 text-sm sm:text-base">
              {selectedCard.title}
            </p>
            <p className="text-center mt-4 text-gray-700 text-sm sm:text-base leading-relaxed">
              {selectedCard.text}
            </p>

            <button
              onClick={() => setSelectedCard(null)}
              className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-md transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Animation */}
      <style>
        {`
        .animate-scale-in {
          animation: scaleIn 0.3s ease-out;
        }
        @keyframes scaleIn {
          from { transform: scale(0.7); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        /* Hide scrollbar for all browsers */
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        `}
      </style>
    </>
  );
};

export default Customers;
