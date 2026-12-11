import React, { useEffect, useState } from "react";
import { LuMenu } from "react-icons/lu";
import { RxCross2 } from "react-icons/rx";

const link = ["Home", "About", "Services", "Packages", "Why Us", "Contact"];

function Navbar() {
  const [show, setShow] = useState(false);
  return (
    <nav className="text-white w-full fixed z-50 bg-black/60">
      <div className=" max-w-7xl mx-auto  flex justify-between items-center lg:px-20 sm:px-10 px-2 py-4">
        {/* logo */}
        <h1 className="text-4xl font-bold">
          Travel<span className="text-orange-500">Hub</span>
        </h1>
        {/* navLink */}
        <ul className="hidden lg:flex gap-8 items-center font-bold">
          {link.map((item, index) => {
            return (
              <li key={index}>
                <a href="#">{item}</a>
              </li>
            );
          })}
        </ul>
        <div className="md:hidden">
          {/* Menu Icon */}
          <LuMenu className="text-4xl" onClick={() => setShow(true)} />

          {/* Overlay Menu */}
          <div
            className={`fixed top-0 left-0 w-full h-screen bg-black text-white p-4 flex flex-col gap-y-10 transform transition-transform duration-500 ease-in-out
            ${show ? "translate-y-0" : "-translate-y-full"}`}
            onClick={() => setShow(false)}
          >
            <RxCross2
              className="text-4xl ml-auto"
              onClick={() => setShow(false)}
            />

            <ul className="flex justify-center items-center flex-col text-3xl gap-y-6">
              {link.map((item, index) => (
                <li key={index} onClick={() => setShow(false)}>
                  <a href="#">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
