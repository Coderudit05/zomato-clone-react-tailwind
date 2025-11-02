import React from "react";
import FeatureCard from "./FeatureCard";

const Feature = () => {
  return (
    <section className="w-full py-10 md:py-16 lg:py-20 bg-gradient-to-b from-pink-50 to-white text-center px-4">
      <div className="flex items-center justify-center">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-pink-600 mb-4 w-full md:w-[60%] lg:w-[40%]">
          What's waiting for you on the app?
        </h2>
      </div>
      <div className="flex items-center justify-center">
        <p className="text-gray-600 text-base md:text-lg lg:text-xl mb-6 md:mb-10 mx-auto w-full md:w-[50%] lg:w-[30%] xl:w-[22%] text-center px-4">
          Our app is packed with features that enable you to experience food
          delivery like never before
        </p>
      </div>
      <FeatureCard />
    </section>
  );
};

export default Feature; 
