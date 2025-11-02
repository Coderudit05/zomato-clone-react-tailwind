// src/components/EternalSection/EternalSection.jsx
import React from "react";
import BrandCard from "./BrandCard";
import { brands } from "./brandsData";

const EternalSection = () => {
  return (
    <section className="py-36 bg-white">
      <div className="max-w-5xl mx-auto text-center px-8 ">
        {/* Header */}
        <div className="mb-14">
          <img
            src="https://b.zmtcdn.com/data/o2_assets/81ed35564614cbdf5188bb72dc7e57b51739536377.png"
            alt="eternal logo"
            className="mx-auto mb-4"
          />
          <div className="flex items-center justify-center gap-4 mt-3">
            <span className="hidden sm:block w-16 md:w-40 lg:w-56 h-1 bg-linear-to-l from-gray-300/80 to-transparent" />{" "}
            <span className="text-gray-500 tracking-wide font-semibold leading-none text-2xl uppercase">
              POWERING INDIA’S <br className="" />
              CHANGING LIFESTYLES
            </span>
            <span className="hidden sm:block w-16 md:w-40 lg:w-56 h-1 bg-linear-to-r from-gray-300/80 to-transparent" />
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {brands.map((item) => (
            <BrandCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EternalSection;
