import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

const Layout = () => {
  return (
    <>
      <Navbar />

      {/* This pushes all page content below the fixed navbar */}
      <main className="min-h-screen pt-[100px]">
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default Layout;
