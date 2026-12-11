import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import about1 from "../assets/about1.webp";
import about2 from "../assets/about2.webp";
import girl1 from "../assets/girl.jpg";
import girl2 from "../assets/girl2.jpeg";
import { GiWorld } from "react-icons/gi";
import { IoPricetagOutline } from "react-icons/io5";

function About() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 200,
      once: false,
    });
  }, []);
  return (
    <div id="about" className="w-full min-h-screen p-4 lg:p-25 flex flex-col md:flex-row gap-20">
      {/* image side */}
      <div className="relative   ">
        <img
          data-aos="zoom-out"
          data-aos-delay="200"
          src={about1}
          alt="about2"
          className=" rounded-2xl mt-10  "
        />

        <img
          src={girl1}
          data-aos="fade-up"
          data-aos-delay="300"
          alt="about1"
          className="absolute  w-[35%]  z-30  bg-center bg-cover border-10 border-white rounded-2xl lg:-my-52 -my-30 -rotate-12"
        />
      </div>
      {/* About Us */}
      <div className="flex flex-col gap-4">
        <p data-aos="zoom-in" data-aos-delay="200" className="lg:text-zinc-500 text-orange-500 text-3xl font-bold">
          About Us
        </p>
        <h2
          data-aos="zoom-in"
          data-aos-delay="300"
          className=" font-bold text-5xl font-fakhwang "
        >
          Embark on a hilarious journey with our travel experts
        </h2>
        <p data-aos="zoom-in" data-aos-delay="400" className="font-semibold text-xl">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis,
          dignissimos!
        </p>
        <p
          data-aos="zoom-in"
          data-aos-delay="500"
          className="text-zinc-500 font-bold text-xl"
        >
          Dolor tortor maximus rhoncus curae donec volutpat felis dapibus. Nisl
          dictumst parturient lorem eget ridiculus magna conubia lectus pede.
        </p>

        <div className="flex gap-2 flex-col lg:flex-row " data-aos="zoom-in" data-aos-delay="200">
          <div className="flex gap-4  ">
            <button className="bg-orange-600 px-4 rounded-2xl text-white">
              <GiWorld />
            </button>
            <div>
              <h4 className="font-bold text-xl">Best Destination</h4>
              <p className="text-zinc-500 font-semibold">
                Efficitur condimentum massa libe.
              </p>
            </div>
          </div>
          <div className="flex gap-4  ">
            <button className="bg-orange-600 px-4 rounded-2xl text-white">
              <IoPricetagOutline />
            </button>
            <div>
              <h4 className="font-bold text-xl">Affordable Price</h4>
              <p className="text-zinc-500 font-semibold">
                Efficitur condimentum massa libe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
