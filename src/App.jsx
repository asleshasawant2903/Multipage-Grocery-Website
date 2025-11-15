import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Loader from "./components/Loader.jsx"; // ADD THIS
import Layout from "./components/Layout.jsx";
import HeroSection from "./components/HeroSection.jsx";
import Category from "./components/Category.jsx";
import Customers from "./components/Customers.jsx";
import Discount from "./components/Discount.jsx";
import Process from "./components/Process.jsx";
import Value from "./components/Value.jsx";
import Fruits from "./Fruits.jsx";
import Milk from "./Milk.jsx";
import Meat from "./Meat.jsx";
import Like from "./Components/Like.jsx";
import Cart from "./Components/Cart.jsx";


const Home = () => {
  return (
    <>
      <HeroSection />
      <Category />
      <Discount />
      <Customers />
      <Value />
      <Process />
    </>
  );
};

const App = () => {

  // Loader State
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 1000, offset: 100, once: false });

    // Loader delay
    setTimeout(() => {
      setLoading(false);
    }, 1500); // 1.5 seconds
  }, []);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/fruits", element: <Fruits /> },
        { path: "/milk", element: <Milk /> },
        { path: "/meat", element: <Meat /> },
        { path: "/like", element: <Like /> },
     { path: "/cart", element: <Cart /> },

      ],
    }
  ]);

  return (
    <>
      {loading ? <Loader /> : <RouterProvider router={router} />}
    </>
  );
};

export default App;
