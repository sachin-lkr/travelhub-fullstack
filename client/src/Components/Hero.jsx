import  { useEffect } from "react";
import heroimg from "../assets/hero.webp";
import AOS from "aos";
import "aos/dist/aos.css";

function Hero() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 200,
      once: false,
    });
  }, []);
  return (
    <div
      id="hero"
      className=" relative w-full lg:h-screen py-30 h-auto bg-center bg-cover"
      style={{ backgroundImage: `url(${heroimg})` }}
    >
     
      {/* black overlay */}
      <div className=" absolute inset-0 bg-black/40"></div>
      {/* content */}
      <div className="w-full relative z-10 flex flex-col justify-center items-center h-full gap-6 text-white px-6">
        <h1
          data-aos="zoom-in"
          data-aos-delay="100"
          className="text-4xl md:text-7xl font-bold text-center font-fakhwang"
        >
          Explore every beautiful <br />
          destinations
        </h1>
        <p
          data-aos="zoom-in"
          data-aos-delay="200"
          className="text-center lg:w-[50%] text-lg"
        >
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci
          magnam dolorem accusantium autem debitis earum possimus voluptate
          aliquam quia vel.
        </p>
        <button
          className="bg-orange-500 mt-5 cursor-pointer px-8 py-4 font-bold rounded-2xl hover:bg-black transition-colors duration-[0.3s]"
          data-aos="slide-up"
          data-aos-delay="300"
        >
          Booking Now
        </button>
      </div>
    </div>
  );
}

export default Hero;
