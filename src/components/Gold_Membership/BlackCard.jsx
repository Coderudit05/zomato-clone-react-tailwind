import React from "react";
import goldImg1 from "../../assets/Gold Membership img/gold-img-1.avif";
import goldImg2 from "../../assets/Gold Membership img/gold-img-2.avif";
import goldImg3 from "../../assets/Gold Membership img/gold-img-3.avif";
import goldImg4 from "../../assets/Gold Membership img/gole-img-4.avif";
import goldImg5 from "../../assets/Gold Membership img/gold-img-5.avif";
import goldImg6 from "../../assets/Gold Membership img/gold-img-6.avif";
import goldImg7 from "../../assets/Gold Membership img/gold-img-7.avif";
import goldImg8 from "../../assets/Gold Membership img/gold-img-8.avif";

const BlackCard = () => {
  return (
    <div className="relative">
      <div className="relative mb-14 flex w-screen flex-col items-center justify-center overflow-hidden bg-black px-10 py-[10vw] text-white xl:px-20 xl:py-40">
        {" "}
        {/* Floating Coins */}
        <img
          src={goldImg1}
          alt="coin left"
          className="absolute left-0 top-20 z-99 size-28 lg:size-36 xl:size-44 2xl:size-48"
          style={{ opacity: 1, transform: "none" }}
        />
        <img
          src={goldImg2}
          alt="coin right"
          className="absolute right-4 top-[2%] z-99 size-36 lg:size-44 xl:size-56 2xl:size-64"
          style={{ opacity: 1, transform: "none" }}
        />
        <img
          src={goldImg3}
          alt="coin bottom"
          className="absolute bottom-[5vw] right-[20vw] z-99 size-24 lg:size-28 xl:size-36 2xl:size-44 will-change-transform"
          style={{ opacity: 1, transform: "none" }}
        />
        {/* Main Content */}
        <div className="flex w-fit flex-col items-center justify-center gap-8 2xl:gap-16">
          {/* Logo and Subtitle */}
          <div className="flex w-[45%] flex-col items-center justify-center gap-6">
            <div>
              <img
                alt="Gold logo"
                src={goldImg4}
                className="mx-auto h-auto w-3/5"
              />
            </div>

            <div className="text-subtitle text-center font-normal bg-linear-to-r from-[#8C6115] via-[#E9C789] to-[#996F25] bg-clip-text text-transparent">
              <div>India’s Top Savings</div>
              <div>Program for Food Lovers</div>
            </div>
          </div>

          {/* GOLD BENEFITS */}
          <div className="inline-flex items-center justify-center gap-2">
            <div className="mb-1 mr-1">
              <span className="bg-linear-to-br from-[#8C6115] via-[#E9C789] to-[#996F25] bg-clip-text text-transparent text-base leading-5">
                ★
              </span>
            </div>
            <div className="text-subHeading tracking-[4px] text-center text-white font-semibold">
              GOLD BENEFITS
            </div>
            <div className="mb-1">
              <span className="bg-linear-to-br from-[#8C6115] via-[#E9C789] to-[#996F25] bg-clip-text text-transparent text-base leading-5">
                ★
              </span>
            </div>
          </div>

          {/* Benefit Cards */}
          <div className="flex flex-row justify-start gap-10 flex-wrap md:flex-nowrap">
            {/* Card 1 */}
            <div className="flex items-center gap-6 rounded-3xl md:max-w-[384px] xl:max-w-[557px]">
              <img
                src={goldImg5}
                alt="Free Delivery"
                className="aspect-square h-full max-h-[74px]"
              />
              <div className="flex w-full flex-col items-start justify-center">
                <div className="bg-linear-to-br from-[#FEF3E0] to-[#FFFEFC] bg-clip-text text-transparent font-medium xl:text-2xl">
                  Free Delivery
                </div>
                <div className="mt-1 bg-linear-to-br from-[#8C6115] via-[#E9C789] to-[#996F25] bg-clip-text text-transparent text-sm font-normal lg:text-base xl:text-xl">
                  At all restaurants within 7 km
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex items-center gap-6 rounded-3xl md:max-w-[384px] xl:max-w-[557px]">
              <img
                src={goldImg6}
                alt="Extra Off"
                className="aspect-square h-full max-h-[74px]"
              />
              <div className="flex w-full flex-col items-start justify-center">
                <div className="bg-linear-to-br from-[#FEF3E0] to-[#FFFEFC] bg-clip-text text-transparent font-medium xl:text-2xl">
                  Up to 30% extra off
                </div>
                <div className="mt-1 bg-linear-to-br from-[#8C6115] via-[#E9C789] to-[#996F25] bg-clip-text text-transparent text-sm font-normal lg:text-base xl:text-xl">
                  At 20,000+ partner restaurants
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Curved Bottom Backgrounds */}
        <div className="absolute bottom-0 left-0 w-1/2">
          <img
            src={goldImg7}
            alt="curve left"
            className="aspect-2466/1089 w-full"
          />
        </div>
        <div className="absolute bottom-0 right-0 w-1/2">
          <img
            src={goldImg8}
            alt="curve right"
            className="aspect-2466/1089 w-full"
          />
        </div>
        {/* White Top & Bottom Curves */}
  <div className="absolute top-0 left-0 w-full h-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
            <circle cx="100" cy="-380" r="400" fill="white" stroke="white" />
          </svg>
        </div>
  <div className="absolute bottom-0 left-0 w-full h-0 rotate-180 bg-white">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
            <circle cx="100" cy="-380" r="400" fill="white" stroke="white" />
          </svg>
        </div>
      </div>
      {/* White Borders on top and bottom */}
      <div className="absolute -top-1 left-0 h-2 w-full rotate-180 bg-white" />
      <div className="absolute -bottom-1 left-0 h-2 w-full rotate-180 bg-white" />
    </div>
  );
};

export default BlackCard;
