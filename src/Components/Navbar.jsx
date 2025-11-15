import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { FaBagShopping } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import { IoMdMenu, IoMdClose } from "react-icons/io";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="w-full border-b border-gray-200 shadow-md bg-white fixed top-0 left-0 z-50">
        <nav className="max-w-[1400px] mx-auto h-[12vh] flex items-center justify-between px-5 md:px-10">

          {/* Logo */}
          <a href="#home" className="text-3xl font-bold">
            Gr<span className="text-orange-600">0</span>cify
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex gap-6 cursor-pointer">
            <li><a href="#home" className="font-bold hover:text-orange-600">Home</a></li>
            <li><a href="#category" className="font-bold hover:text-orange-600">Category</a></li>
            <li><a href="#customers" className="font-bold hover:text-orange-600">Customers</a></li>
            <li><a href="#values" className="font-bold hover:text-orange-600">Our Values</a></li>
            <li><a href="#process" className="font-bold hover:text-orange-600">Our Process</a></li>
          </ul>

          {/* Search Bar */}
          <div className="relative hidden sm:flex w-[250px] md:w-[300px]">
            <input
              type="text"
              placeholder="Search"
              className="w-full rounded-full px-4 py-2 pr-12 border bg-transparent border-gray-300 outline-none focus:border-orange-600"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-600 text-white p-2 rounded-full">
              <FaSearch />
            </button>
          </div>

          {/* Icons with Tooltip */}
          <div className="flex items-center gap-5 relative">
            {/* Heart Icon */}
            <div className="relative group">
              <Link to="/like" className="text-zinc-800 text-xl hover:text-orange-600">
                <FaHeart />
              </Link>
              <span className="absolute bottom-[-30px] left-1/2 -translate-x-1/2 text-sm bg-black text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                Wishlist
              </span>
            </div>

            {/* Bag Icon */}
            <div className="relative group">
              <Link to="/cart" className="text-zinc-800 text-xl hover:text-orange-600">
                <FaBagShopping />
              </Link>
              <span className="absolute bottom-[-30px] left-1/2 -translate-x-1/2 text-sm bg-black text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                Cart
              </span>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-zinc-800 text-3xl md:hidden hover:text-orange-600"
            >
              {menuOpen ? <IoMdClose /> : <IoMdMenu />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`fixed top-[12vh] left-0 w-full bg-white border-t border-gray-200 shadow-md md:hidden transition-all duration-300 ${
            menuOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-5"
          }`}
        >
          <ul className="flex flex-col items-center gap-5 py-6 font-semibold">
            <li><a href="#home" className="text-lg hover:text-orange-600" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#category" className="text-lg hover:text-orange-600" onClick={() => setMenuOpen(false)}>Category</a></li>
            <li><a href="#customers" className="text-lg hover:text-orange-600" onClick={() => setMenuOpen(false)}>Customers</a></li>
            <li><a href="#values" className="text-lg hover:text-orange-600" onClick={() => setMenuOpen(false)}>Our Values</a></li>
            <li><a href="#process" className="text-lg hover:text-orange-600" onClick={() => setMenuOpen(false)}>Our Process</a></li>
          </ul>
        </div>
      </header>
    </>
  );
};

export default Navbar;
