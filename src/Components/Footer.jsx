import React from "react";
import { FaInstagram } from "react-icons/fa";
import { TiSocialFacebookCircular } from "react-icons/ti";
import { TiSocialLinkedinCircular } from "react-icons/ti";
import { FaTwitter } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoMdCall } from "react-icons/io";

const quickLink = [
  {
    title: "Quick Links",
    link: ["Home", "About", "Services", "Features", "Contact"],
  },
];

const travelServices = [
  {
    title: "Travel Services",
    link: [
      "Tour Packages",
      "Flight & Hotel Deals",
      "Travel Insurance",
      "Visa Assistance",
      "Online Booking",
    ],
  },
];

const socialIcons = [
  {
    title: "Follow Us",
    link: [
      {
        name: "Facebook",
        icons: TiSocialFacebookCircular,
      },
      {
        name: "Instagram",
        icons: FaInstagram,
      },
      {
        name: "Linkedin",
        icons: TiSocialLinkedinCircular,
      },
      {
        name: "Twitter",
        icons: FaTwitter,
      },
    ],
  },
];

function Footer() {
  return (
    <div className="w-full bg-black text-white lg:px-20 px-4 flex flex-col gap-12 justify-center items-center">
      <div
        id="top"
        className="w-full bg-[#046e8f] lg:px-10 lg:p-6 p-4 -mt-[120px] flex flex-col gap-5 lg:flex-row rounded-md justify-between items-start "
      >
        <div className="lg:w-[70%] w-full flex flex-col justify-between gap-5">
          <h1 className="lg:text-3xl text-4xl font-Fahkwang lg:w-[60%] font-semibold w-full">
            Crafting Unforgettable Moments, One Trip at a <br /> Time
          </h1>
          <hr className="lg:w-[10%] w-[20%] border-2 text-orange-500" />
        </div>
        <div className=" flex flex-col gap-6 items-start ">
          <h3 className=" text-2xl font-Fahkwang">Subscribe our Newsletter</h3>
          <div className="flex gap-2 lg:flex-row flex-col">
            <input
              type="text"
              placeholder="Enter Your email.."
              className="p-4 text-black bg-white rounded-2xl"
            />
            <button className="text-white p-4 lg:py-2 px-4 bg-orange-600 rounded-2xl">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div id="middle" className="w-full lg:flex space-y-8 justify-between items-start">
        {/* GlobeSprint */}
        <div className="flex flex-col gap-4 lg:w-[30%] ">
          <h2 className="lg:text-3xl text-5xl font-Fahkwang">GlobeSprint</h2>
          <p className=" text-gray-300">
            Potenti molestie vitae viverra sodales at. Aenean faucibus gravida
            laoreet consequat mollis arcu diam pulvinar pellentesque.
          </p>
          <div className="space-y-2">
            <div className="flex gap-2 items-center">
              <MdEmail className="text-orange-600 text-2xl cursor-pointer " />
              <p className="text-gray-300">sachin9973083181@gmail.com</p>
            </div>
            <div className="flex gap-2 items-center">
              <IoMdCall className="text-orange-600 text-2xl cursor-pointer" />
              <p className="text-gray-300">+91 6206136626</p>
            </div>
          </div>
        </div>
        {/* Quick Links */}
        <div>
          {quickLink.map((item, index) => {
            return (
              <div key={index} className="space-y-4">
                <h1 className="lg:text-2xl text-3xl">{item.title}</h1>
                <ul className="flex flex-col gap-2">
                  {item.link.map((linkItem, i) => (
                    <li
                      key={i}
                      className="text-gray-300 hover:text-orange-500 cursor-pointer text-xl"
                    >
                      {linkItem}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        {/* Travel Services */}
        <div>
          {travelServices.map((item, index) => {
            return (
              <div key={index} className="space-y-4">
                <h2 className="lg:text-2xl text-3xl">{item.title}</h2>
                <ul className="flex flex-col gap-2">
                  {item.link.map((linkItem, i) => {
                    return (
                      <li
                        key={i}
                        className="text-gray-300 hover:text-orange-500 cursor-pointer text-xl"
                      >
                        {linkItem}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
        {/* Follow Us */}
        <div>
          {socialIcons.map((item, index) => {
            return (
              <div key={index} className="space-y-4">
                <h2 className="lg:text-2xl text-3xl">{item.title}</h2>
                <ul className="flex flex-col gap-2">
                  {item.link.map((item,index)=>{
                    return(
                      <li key={index} className="text-gray-300 hover:text-orange-500 cursor-pointer">
                        <div className="flex items-center gap-2">
                          <item.icons className="text-2xl text-orange-600"/>
                          <h1 className="text-xl">{item.name}</h1>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
              
            );
          })}
        </div>
      </div>
      <hr className="w-full border-2 text-zinc-600" />
      <div id="bottom" className="mb-12">
        <p>Copyright © 2026 Sachin. All rights reserved.</p>
      </div>
    </div>
  );
}

export default Footer;
