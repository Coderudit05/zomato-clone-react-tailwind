import React from "react";

const DownloadAppSection = () => {
  return (
    <section className="flex justify-center items-center p-20 bg-white">
  <div className="w-full max-w-5xl bg-linear-to-b from-pink-50 to-pink-100 rounded-3xl shadow-lg flex flex-col md:flex-row items-center justify-between px-6 md:px-12 border border-pink-100 pt-12">
        {" "}
        {/* Left Side */}
        <div className="flex-1 flex flex-col items-start justify-center mb-10 md:mb-0">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4">
            Download the app now!
          </h2>
          <p className="text-lg text-gray-500 mb-6">
            Experience seamless online ordering
            <br className="hidden md:block" />
            only on the Zomato app
          </p>
          <div className="flex gap-4">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <img
                src="https://b.zmtcdn.com/data/o2_assets/aad864bd17860b27634fe621001c32db1739350431.png"
                alt="Get it on Google Play"
                className="h-12 w-auto"
              />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <img
                src="https://b.zmtcdn.com/data/o2_assets/df6464de32f4a09262cee301f65aaa661739351256.png"
                alt="Download on the App Store"
                className="h-12 w-auto"
              />
            </a>
          </div>
        </div>
        {/* Right Side */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="relative flex flex-col items-center">
            <img
              src="https://b.zmtcdn.com/data/o2_assets/3f7e2757e62fd22592b879bd56b666011742294630.png"
              alt="Mobile"
              className="w-60 md:w-72"
            />
            <div className="absolute top-12 left-1/2 -translate-x-1/2 flex flex-col items-center w-full">
              <p className="text-center text-gray-600 text-base font-medium mb-2">
                Scan the QR code to
                <br />
                download the app
              </p>
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=https://zomato.com/app"
                alt="QR Code"
                className="w-28 h-28 rounded-lg border-4 border-white shadow-md bg-white"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadAppSection;
