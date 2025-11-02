import React from "react";
import { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import RestaurantDetails from "./RestaurantDetails";

const RestaurantsList = () => {
  // ye state restaurants data ko store karega
  const [restaurants, setRestaurants] = useState([]);

  // ye state selected restaurant ko store karega
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Jab component mount ho, dummy data ko state me set karo
    // Mount : means jab component pehli baar render hota hai
    // Unmount : means jab component DOM se remove ho jata hai

    fetch(
      "https://api.openbrewerydb.org/v1/breweries?per_page=12&by_city=new_york"
    )
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })

      .then((data) => {
        // Normalize the data to our card shape

        const normalizedData = data.map((item) => ({
          id: item.id,
          name: item.name,
          description: `${item.brewery_type?.toUpperCase() || "Brewery"} • ${
            item.city || ""
          }${item.state ? ", " + item.state : ""}`, // iska matlab hai ki agar brewery_type undefined hai to "Brewery" use karo
          imageUrl: `https://picsum.photos/seed/${encodeURIComponent(
            item.id
          )}/600/400`, // Random Image
          details: {
            address: [item.street, item.city, item.state, item.postal_code]
              .filter(Boolean)
              .join(", "),
            phone: item.phone || "N/A",
            website: item.website_url || "",
          },
        }));

        setRestaurants(normalizedData);
        setError("");
      })
      .catch(
        (err) => (
          console.log("Failed to Fetch restaurants : ", err),
          setError("unable to load restaurants. Please try again"),
          setLoading(false)
        )
      )
      .finally(() => setLoading(false));
  }, []); // Empty dependency array means ye sirf ek baar chalega jab component mount hoga

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-pink-600 mb-6 text-center">
        Restaurants Near You
      </h1>

      {loading && <p className="text-center text-gray-500">Loading...</p>}
      {error && !loading && <p className="text-center text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-16">
          {restaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onClick={() => setSelectedRestaurant(restaurant)}
            />
          ))}
        </div>
      )}

      {/* Details modal, sirf tab dikhe jab koi card select ho */}
      {selectedRestaurant && (
        <RestaurantDetails
          restaurant={selectedRestaurant}
          onClose={() => setSelectedRestaurant(null)}
        />
      )}
    </div>
  );
};

export default RestaurantsList;
