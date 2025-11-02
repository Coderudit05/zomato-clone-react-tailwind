import React from "react";

const RestaurantCard = ({ restaurant, onClick }) => (
  // group class se andar ki image ko bhi hover effect mil sakta hai
  <div
    className="bg-white rounded-lg shadow-md p-4 cursor-pointer transition-all duration-300
      hover:scale-105 hover:shadow-2xl hover:shadow-gray-300 group"
    onClick={onClick}
  >
    <img
      src={restaurant.imageUrl}
      alt={restaurant.name}
      className="w-full h-40 object-cover rounded-lg mb-2 transition-all duration-300 group-hover:scale-105"
    />
    <h3 className="text-lg font-bold">{restaurant.name}</h3>
    <p className="text-gray-600">{restaurant.description}</p>
  </div>
);

export default RestaurantCard;