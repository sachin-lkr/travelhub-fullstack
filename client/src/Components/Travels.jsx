import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaPlay } from "react-icons/fa";

import cta from "../assets/cta1.webp";

const statsData = [
  {
    id: 1,
    number: "27K+",
    title: "Happy Travelers",
  },
  {
    id: 2,
    number: "50+",
    title: "Top Destinations",
  },
  {
    id: 3,
    number: "4.8/5",
    title: "Customer Reviews",
  },
  {
    id: 4,
    number: "30+",
    title: "Country Places",
  },
];

function Travels() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 200,
      once: false,
    });
  }, []);
  return (
    <>
      <div
        className="w-full relative lg:h-[500px] h-auto p-10 lg:p-22 bg-center bg-cover flex flex-col justify-center items-center"
        style={{ backgroundImage: `url(${cta})` }}
      >
        <div className=" absolute  w-full h-full inset-0 bg-black/50"></div>
        <div className="relative z-10 flex flex-col justify-center items-center  gap-6">
          <h1
            data-aos="zoom-out"
            data-aos-delay="100"
            className=" lg:text-5xl text-3xl font-fakhwang font-semibold lg:w-[60%] w-full text-center capitalize text-white "
          >
            No matter where you’re going from, we take you there
          </h1>
          <p
            data-aos="zoom-out"
            data-aos-delay="200"
            className="lg:w-[60%] w-full  font-semibold text-white text-lg text-center"
          >
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Delectus
            veritatis hic doloremque quibusdam reiciendis consequatur quis iusto
            exercitationem. Nisi, odit?
          </p>
          <div
            data-aos="zoom-out"
            data-aos-delay="300"
            className=" bg-white p-7 rounded-full"
          >
            <FaPlay className="text-orange-600 text-2xl" />
          </div>
        </div>
      </div>
      <div className="w-full py-10 bg-gray-100 items-center justify-center px-4  ">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {statsData.map((item) => (
            <div data-aos="zoom-in" data-aos-delay="200" key={item.id}>
              <h2 className="text-7xl font-bold text-orange-600">
                {item.number}
              </h2>
              <p className=" font-semibold">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Travels;
