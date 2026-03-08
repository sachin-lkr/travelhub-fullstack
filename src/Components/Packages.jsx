import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { tourpackages } from "../Content";
import { RiCalendarEventLine } from "react-icons/ri";
import { IoIosPeople } from "react-icons/io";

function Packages() {
  
  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 200,
      once: false,
    });
  }, []);
  return (
    <div
      id="packages"
      className="w-full bg-gray-200 flex flex-col justify-center items-center gap-10 lg:px-22 px-5 lg:py-22  py-20"
    >
      <div id="top" className=" flex flex-col lg:flex-row justify-between space-y-5">
        <div>
          <h1
            data-aos="zoom-in"
            data-aos-delay="100"
            className="lg:text-6xl text-3xl font-semibold font-fakhwang"
          >
            Explore Our Most Popular Travel Packages
          </h1>
        </div>
        <div
          data-aos="zoom-in"
          data-aos-delay="200"
          className=" flex flex-col justify-center  gap-7"
        >
          <p className="text-gray-500 w-full text-left">
            Dictum viverra enim quam consectetur posuere ex montes duis purus
            sociosqu. Blandit pulvinar mollis a aptent egestas convallis.
          </p>

          <hr className="w-[15%] border-2 border-orange-600" />
        </div>
      </div>
      <div className="bottom w-full mx-20 grid lg:grid-cols-3 gap-4 ">
        {tourpackages.map((item, index) => {
          return (
            <div
              data-aos="zoom-in"
              data-aos-delay="300"
              key={index}
              className="w-full rounded-2xl overflow-hidden bg-white  cursor-pointer"
            >
              <div className="relative">
                <img src={item.image} alt={item.name} className="relative" />
                <div className="absolute top-0 left-8 p-2 rounded-xl text-white bg-orange-600">
                  <h1 className="font-bold text-xl">{item.price}</h1>
                  <span>/Person</span>
                </div>
              </div>
              <div className="p-8 flex flex-col gap-4">
                <h1 className="font-Fahkwang text-2xl font-semibold">
                  {item.name}
                </h1>
                <hr className="text-zinc-200" />
                <div className="flex gap-4 items-center text-center">
                  <div className="flex items-center gap-1 text-zinc-500">
                    <RiCalendarEventLine className="text-orange-400  text-xl" />{" "}
                    <span>{item.days}</span>
                  </div>
                  <div className="flex items-center gap-1 text-zinc-500">
                    <IoIosPeople className="text-orange-400  text-xl" />{" "}
                    <span>{item.days}</span>
                  </div>
                </div>
                <p className="text-zinc-500 font-semibold">{item.about}</p>
                <button className="w-full bg-orange-500 py-3 text-xl font-bold text-white rounded-2xl cursor-pointer hover:bg-orange-600 focus:bg-black transition-all">
                  {item.btn}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Packages;
