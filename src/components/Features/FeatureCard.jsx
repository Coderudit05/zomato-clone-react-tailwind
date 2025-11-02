import React from "react";

import collectionImg from "../../assets/Features_img/collection.avif";
import foodOnTrainImg from "../../assets/Features_img/food on train.avif";
import giftCardImg from "../../assets/Features_img/gift card.avif";
import gournmetImg from "../../assets/Features_img/gournmet.avif";
import healthyImg from "../../assets/Features_img/healthy.avif";
import offerImg from "../../assets/Features_img/offer.avif";
import phoneImg from "../../assets/Features_img/phone img.avif";
import planAPartyImg from "../../assets/Features_img/plan a party.avif";
import scheduleOrderImg from "../../assets/Features_img/shedule your order.avif";
import vegModeImg from "../../assets/Features_img/veg mode.avif";

const FeatureCard = () => {
  return (
    <div className="min-h-80 flex items-center justify-center px-4 md:px-8">
      <div className="w-full md:w-[80%] lg:w-[70%] xl:w-[50%] h-full flex flex-col md:flex-row gap-4 md:gap-2">
        {/* left side feature section */}
        <div className="h-full w-full md:w-1/3 flex items-center justify-center">
          <div className="flex flex-col items-center justify-center gap-2 mt-0 md:mt-10">
            <span className="h-20 md:h-24 w-20 md:w-24 bg-neutral-100 rounded-2xl shadow-md p-2 flex flex-col items-center justify-center">
              <img className="h-8 md:h-12" src={healthyImg} alt="Healthy" />
              <p className="text-xs md:text-sm font-semibold">Healthy</p>
            </span>
            <span className="h-20 md:h-24 w-20 md:w-24 bg-neutral-100 rounded-2xl shadow-md ml-4 md:ml-8 p-2 flex flex-col items-center justify-center">
              <img className="h-8 md:h-12" src={planAPartyImg} alt="Plan a Party" />
              <p className="text-xs md:text-sm font-semibold">Plan a Party</p>
            </span>
          </div>

          <div className="flex flex-col items-center justify-center gap-2">
            <span className="h-20 md:h-24 w-20 md:w-24 bg-neutral-100 rounded-2xl shadow-md p-2 flex flex-col items-center justify-center">
              <img className="h-8 md:h-12" src={vegModeImg} alt="Veg Mode" />
              <p className="text-xs md:text-sm font-semibold">Veg Mode</p>
            </span>
            <span className="h-20 md:h-24 w-20 md:w-24 bg-neutral-100 rounded-2xl shadow-md p-2 ml-4 md:ml-8 flex flex-col items-center justify-center">
              <img className="h-8 md:h-12" src={giftCardImg} alt="Gift Cards" />
              <p className="text-xs md:text-sm font-semibold">Gift Cards</p>
            </span>
          </div>
        </div>

        {/* middle phone image section */}
        <div className="h-full w-full md:w-1/3 relative flex items-center justify-center my-8 md:my-0">
          <img className="h-64 md:h-auto max-h-96" src={phoneImg} alt="Phone" />
          <span className="absolute py-2 px-3 bg-neutral-100 shadow-md rounded-2xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col md:flex-row flex-wrap items-center justify-center gap-2 max-w-[150px] md:max-w-none">
            <img className="h-8 md:h-auto" src={scheduleOrderImg} alt="Schedule" />
            <p className="text-xs md:text-sm text-center font-semibold leading-tight px-2">
              Schedule Your Order
            </p>
          </span>
        </div>

        {/* right side feature section */}
        <div className="h-full w-full md:w-1/3 flex items-center justify-center">
          <div className="flex flex-col items-center justify-center gap-2">
            <span className="h-20 md:h-24 w-20 md:w-24 bg-neutral-100 rounded-2xl shadow-md p-2 flex flex-col items-center justify-center">
              <img className="h-8 md:h-12" src={gournmetImg} alt="Gourmet" />
              <p className="text-xs md:text-sm font-semibold">Gourmet</p>
            </span>
            <span className="h-20 md:h-24 w-20 md:w-24 bg-neutral-100 rounded-2xl shadow-md mr-4 md:mr-8 p-2 flex flex-col items-center justify-center">
              <img className="h-8 md:h-12" src={foodOnTrainImg} alt="Food on Train" />
              <p className="text-xs md:text-sm font-semibold text-center">Food on Train</p>
            </span>
          </div>

          <div className="flex flex-col items-center justify-center gap-2 mt-0 md:mt-10">
            <span className="h-20 md:h-24 w-20 md:w-24 bg-neutral-100 rounded-2xl shadow-md p-2 flex flex-col items-center justify-center">
              <img className="h-8 md:h-12" src={offerImg} alt="Offers" />
              <p className="text-xs md:text-sm font-semibold">Offers</p>
            </span>
            <span className="h-20 md:h-24 w-20 md:w-24 bg-neutral-100 rounded-2xl shadow-md p-2 mr-4 md:mr-8 flex flex-col items-center justify-center">
              <img className="h-8 md:h-12" src={collectionImg} alt="Collections" />
              <p className="text-xs md:text-sm font-semibold">Collections</p>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;