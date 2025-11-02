import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar.jsx";
import Home from "./components/Home/Home.jsx";
import About from "./components/About/About.jsx";
import Features from "./components/Features/Features.jsx";
import Gold_Membership from "./components/Gold_Membership/Gold_Membership.jsx";
import Footer from "./components/Footer/Footer.jsx";
import EternalSection from "./components/EternalSection/EternalSection.jsx";
import DownloadAppSection from "./components/DownloadAppSection/DownloadAppSection.jsx";
import RestaurantsList from "./components/Restaurants/RestaurantsList.jsx";
import Login from "./components/Auth/Login.jsx";
import Signup from "./components/Auth/Signup.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <div className="bg-gray-800 h-screen">
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home />
                <About />
                <RestaurantsList />
                <Features />
                <Gold_Membership />
                <EternalSection />
                <DownloadAppSection />
                <Footer />
              </>
            }
          />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
