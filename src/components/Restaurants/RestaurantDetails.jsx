import React from "react";

const RestaurantDetails = ({ restaurant, onClose }) => {
  if (!restaurant) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-10 w-full max-w-lg relative">
        <button
          className="absolute top-1 right-3 text-2xl bg-red-600 h-8 w-8 flex items-center justify-center   text-white cursor-pointer rounded-md hover:text-gray-700"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>

        <img
          src={restaurant.imageUrl}
          alt={restaurant.name}
          className="w-full h-56 object-cover hover:scale-105 rounded mb-4 transition-transform duration-300 cursor-pointer"
        />
        <h2 className="text-2xl font-bold text-pink-600 mb-1">{restaurant.name}</h2>
        <p className="text-gray-700 mb-3">{restaurant.description}</p>

        {restaurant.details?.address && (
          <p className="text-gray-600">
            <span className="font-semibold">Address: </span>
            {restaurant.details.address}
          </p>
        )}
        {restaurant.details?.phone && (
          <p className="text-gray-600">
            <span className="font-semibold">Phone: </span>
            {restaurant.details.phone}
          </p>
        )}
        {restaurant.details?.website && (
          <p className="mt-2">
            <a
              href={restaurant.details.website}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline"
            >
              Visit Website
            </a>
          </p>
        )}
      </div>
    </div>
  );
};

export default RestaurantDetails;