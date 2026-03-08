import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import service2 from "../assets/service2.webp";
import service3 from "../assets/service3.webp";
import service4 from "../assets/service4.webp";
import service5 from "../assets/service5.webp";
import service6 from "../assets/service6.webp";
import { FaPlay } from "react-icons/fa";
import service1 from "../assets/service1.webp";
import { service } from "../Content";

function Services() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 200,
      once: false,
    });
  }, []);
  return (
    <div
      id="services"
      className="relative w-full lg:min-h-screen lg:p-25 p-4 bg-gray-200 flex flex-col  items-center  "
    >
      <div className=" flex flex-col lg:gap-4 gap-10 lg:text-center lg:items-center justify-center">
        <h1
          data-aos="zoom-out"
          data-aos-delay="100"
          className="text-5xl font-fakhwang font-bold"
        >
          Discover Your Next Dream Destination
        </h1>
        <h1
          data-aos="zoom-out"
          data-aos-delay="200"
          className="lg:w-[60%] w-full"
        >
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repellendus
          illum iure doloribus. Id, aspernatur? Nulla aliquam veniam in ea
          cumque.
        </h1>
        <div
          data-aos="zoom-out"
          data-aos-delay="300"
          className="w-20 bg-orange-500 p-0.5"
        ></div>
      </div>
      {/* services section */}

      <div
        id="left"
         className="mt-20 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {service.map((item, index) => {
          return (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay="400"
              id="first-row"
              style={{ backgroundImage: `url(${item.image})` }}
              className="relative bg-cover bg-center w-full h-[350px] rounded-md p-8 flex justify-center items-end"
            >
              {/* gradient overlay */}
              <div className="absolute rounded-md inset-0 bg-gradient-to-t from-black/60 via-black/40 to-white/10"></div>
              {/* gradient ends */}

              <div className="relative z-10 w-full flex flex-row  justify-between items-start lg:gap-1 gap-3">
                <div className="lg:w-[80%] w-full">
                  <h1 className="text-white text-2xl font-semibold">
                    {item.name}
                  </h1>
                  <p className="text-white text-lg">{item.loction}</p>
                </div>

                <div className="w-[20%] bg-white rounded-full flex justify-center items-center p-3">
                  <item.icons className="lg:text-2xl text-xl" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Services;
