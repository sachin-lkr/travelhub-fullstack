import React, { useEffect } from "react";
import { features } from "../Content";
import AOS from "aos";
import "aos/dist/aos.css";

function Features() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 200,
      once: false,
    });
  }, []);
  return (
    <div className="w-full ">
      <div className="w-full lg:px-20 px-4 flex flex-col mt-25 pb-45 gap-6 justify-center items-center">
        <div className="space-y-4 flex flex-col justify-between items-center">
          <h1
            data-aos="zoom-in"
            data-aos-delay="100"
            className="lg:text-5xl text-3xl font-semibold text-center font-Fahkwang"
          >
            Why Should You Travel With Us
          </h1>
          <p
            data-aos="zoom-in"
            data-aos-delay="200"
            className="text-gray-500 text-center lg:w-[60%] w-full"
          >
            Dictum viverra enim quam consectetur posuere ex montes duis purus
            sociosqu. Blandit pulvinar mollis a aptent egestas convallis.
          </p>
        </div>
        <div
          data-aos="zoom-in"
          data-aos-delay="300"
          className="w-full grid lg:grid-cols-3 gap-5 justify-center items-start "
        >
          {features.map((item, index) => {
            return (
              <div
                key={index}
                className="w-full rounded-2xl bg-gray-200 p-6 flex flex-col items-center text-center justify-center space-y-4"
              >
                <span className="bg-orange-500 p-4 cursor-pointer rounded-md text-white">
                  {<item.icon className="text-3xl" />}
                </span>
                <h3 className="font-bold text-2xl">{item.name}</h3>
                <p className="text-zinc-500 font-semibold">{item.about}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Features;
