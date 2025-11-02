import React from "react";
import homeImg from "./About Card/home_img.webp";
import mapImg from "./About Card/map img.avif";
import deliveryImg from "./About Card/total delilvery img.avif";

const About = () => {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen py-16 md:py-0 bg-white overflow-hidden text-center px-4">
      {" "}
      {/* Wavy Pink Background Images */}
      <img
        src="/src/assets/wavy pink img for about.avif"
        alt=""
        className="absolute right-[-10%] md:right-[-5%] top-20 rotate-90 w-[50vw] md:w-[40vw] lg:w-[35vw]"
      />
      <img
        src="/src/assets/wavy pink img for about.avif"
        alt=""
        className="absolute left-[-10%] top-20 rotate-90"
        style={{ maxWidth: "40vw" }}
      />
      {/* Floating Food Images */}
      <img
        src="/src/assets/burger.png"
        alt="Burger"
        className="absolute top-1/3 left-5 md:left-20 w-24 md:w-32 lg:w-48 animate-float z-10"
      />
      <img
        src="/src/assets/pizza.png"
        alt="Pizza"
        className="absolute bottom-20 md:bottom-32 right-10 md:right-28 w-20 md:w-32 lg:w-40 animate-float-delayed z-10"
      />
      <img
        src="/src/assets/momos.png"
        alt="Momos"
        className="absolute top-10 right-10 md:right-44 w-20 md:w-32 lg:w-40 animate-float-slow z-10"
      />
      {/* Hero Text */}
      <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-rose-500 z-10">
        {" "}
        Better food for <br /> more people
      </h1>
      <p className="mt-4 md:mt-6 text-gray-600 max-w-xs md:max-w-lg mx-auto text-base md:text-lg z-10 px-4">
        For over a decade, we’ve enabled our customers to discover new tastes,
        delivered right to their doorstep.
      </p>
      {/* Stats Section */}
      <div className="mt-8 md:mt-12 flex flex-col md:flex-row items-center justify-center bg-yellow-100 shadow-lg rounded-2xl px-4 md:px-8 py-4 md:py-6 gap-4 md:gap-8 z-10 max-w-4xl mx-auto">
        {" "}
        <div className="text-center flex flex-col items-center">
          <img
            src={homeImg}
            alt="Restaurants"
            className="mx-auto mb-2 w-10 h-10 md:w-12 md:h-12 object-contain"
          />
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">
            3,00,000+
          </h2>
          <p className="text-sm md:text-base text-gray-500">restaurants</p>
        </div>
        <div className="h-10 w-px bg-gray-200 hidden md:block"></div>
        <div className="text-center flex flex-col items-center">
          <img
            src={mapImg}
            alt="Cities"
            className="mx-auto mb-2 w-12 h-12 object-contain"
          />
          <h2 className="text-2xl font-bold text-gray-800">800+</h2>
          <p className="text-gray-500">cities</p>
        </div>
        <div className="h-10 w-px bg-gray-200 hidden md:block"></div>
        <div className="text-center flex flex-col items-center">
          <img
            src={deliveryImg}
            alt="Orders Delivered"
            className="mx-auto mb-2 w-12 h-12 object-contain"
          />
          <h2 className="text-2xl font-bold text-gray-800">3 billion+</h2>
          <p className="text-gray-500">orders delivered</p>
        </div>
      </div>
    </section>
  );
};

export default About;
