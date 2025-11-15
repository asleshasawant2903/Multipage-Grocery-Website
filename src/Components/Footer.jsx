import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-100 mt-[150px]">
      <div className="max-w-[1400px] mx-auto px-6 py-16 flex md:flex-row flex-col justify-between items-start">

        {/* Left Section */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
  <a href="#" className="text-3xl font-bold block mb-3">
    Gr<span className="text-orange-600">0</span>cify
  </a>

  <p className="text-gray-600 mb-1 max-w-[400px]">
    Lorem ipsum dolor sit amet consectetur adipisicing elit.
    Praesentium soluta deserunt nisi facilis, corrupti voluptatum!
  </p>

  <p className="text-sm text-gray-500">
    2025 © All Rights Reserved
  </p>
</div>


        {/* Right Section */}
      <div className="w-full md:w-1/2 text-gray-700 flex flex-col md:flex-row md:justify-between items-center md:items-start text-center md:text-left">

  {/* Company + Support */}
  <div>
    <div className="flex flex-col sm:flex-row gap-10 md:gap-20">
      {/* Company */}
      <div className="mt-8 md:mt-0">
        <h2 className="font-bold text-2xl mb-3">Company</h2>
        <p className="hover:text-orange-600 cursor-pointer">About</p>
        <p className="hover:text-orange-600 cursor-pointer">FAQs</p>
      </div>

      {/* Support */}
      <div className="mt-8 md:mt-0">
        <h2 className="font-bold text-2xl mb-3">Support</h2>
        <p className="hover:text-orange-600 cursor-pointer">Support Center</p>
        <p className="hover:text-orange-600 cursor-pointer">Feedback</p>
        <p className="hover:text-orange-600 cursor-pointer">Contact Us</p>
      </div>
    </div>
  </div>

  {/* Stay Connected */}
  <div className="mt-10 md:mt-0">
    <h2 className="font-bold text-2xl mb-3">Stay Connected</h2>
    <p>Questions or feedback?</p>
    <p>We’d love to hear from you.</p>

    {/* Input + Button */}
    <div className="flex justify-center md:justify-start mt-5">
      <input
        placeholder="Email"
        className="bg-transparent px-3 py-2 rounded-l-lg border border-gray-300 w-60 focus:outline-none"
      />
      <button className="py-2 px-4 bg-orange-500 text-white rounded-r-lg hover:bg-orange-600">
        Send
      </button>
    </div>
  </div>
</div>


      </div>
    </footer>
  )
}

export default Footer
