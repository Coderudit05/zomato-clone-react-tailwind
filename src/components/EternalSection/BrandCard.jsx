// src/components/EternalSection/BrandCard.jsx
import React from "react";

const BrandCard = ({ img, title, description, link, gradient }) => {
  return (
    <div
      className={`cursor-pointer rounded-3xl shadow-md p-6 flex flex-col items-center text-center 
        bg-linear-to-br ${gradient} hover:scale-125 border-transparent hover:border-${gradient} transition-transform duration-300`}
    >
      <img
        src={img}
        alt={title}
        className="w-20 h-20 mb-4 object-contain rounded-md"
      />

      <h3 className="font-bold text-lg text-gray-800">{title}</h3>
      <p className="text-sm text-gray-600 my-2">{description}</p>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-red-500 font-semibold hover:underline"
      >
        Check it out →
      </a>
    </div>
  );
};

export default BrandCard;
