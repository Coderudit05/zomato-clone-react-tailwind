import React from "react";

const Home = () => {
  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Animation */}
      <style>{`
        @keyframes gradient-shift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient-shift 3s ease infinite;
        }
      `}</style>

      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src="https://b.zmtcdn.com/data/file_assets/2627bbed9d6c068e50d2aadcca11ddbb1743095810.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-opacity-50 z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center text-white px-4">
        <h1
          className="text-red-600 font-extrabold text-7xl mb-4 drop-shadow-lg"
          style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900 }}
        >
          zomato
        </h1>

        <h2
          className="text-transparent bg-clip-text bg-linear-to-r from-red-500 via-yellow-400 to-orange-500 animate-gradient font-bold text-7xl mb-2 drop-shadow-lg"
          style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}
        >
          India's #1
        </h2>

        <h3
          className="text-transparent bg-clip-text bg-linear-to-r from-red-500 via-yellow-400 to-orange-500 animate-gradient font-bold text-6xl tracking-wide mb-6 drop-shadow-lg"
          style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}
        >
          food delivery app
        </h3>

        <p
          className="text-white uppercase tracking-normal text-xl font-medium mb-8"
          style={{ fontFamily: "Poppins, sans-serif", fontWeight: 500 }}
        >
          Experience fast & easy online ordering
          <br />
          on the Zomato app
        </p>

        {/* Store Buttons */}
        <div className="flex gap-4 mb-[-10] flex-wrap justify-center">
          <a
            href="#"
            className="inline-block transition-transform hover:scale-105"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Get it on Google Play"
              className="h-16"
            />
          </a>

          <a
            href="#"
            className="inline-block transition-transform hover:scale-105"
          >
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="Download on the App Store"
              className="h-16"
            />
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator (Fixed at Bottom) */}
      <div className="cursor-pointer absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-lg text-gray-200 z-30">
        Scroll down <span className="ml-1">↓</span>
      </div>
    </div>
  );
};

export default Home;
