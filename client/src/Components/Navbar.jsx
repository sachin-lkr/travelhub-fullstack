import React, { useEffect, useState } from "react";
import { LuMenu } from "react-icons/lu";
import { RxCross2 } from "react-icons/rx";

const link = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Packages", href: "#packages" },
  { name: "Why Us", href: "#why-us" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [show, setShow] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleOpenLogin = () => {
    setShow(false);
    setIsLoginOpen(true);
  };
  return (
    <nav className="text-white w-full fixed z-50 bg-black/60">
      <div className=" max-w-7xl mx-auto  flex justify-between items-center lg:px-20 sm:px-10 px-2 py-4">
        {/* logo */}
        <a href="#home" className="text-4xl font-bold">
          Travel<span className="text-orange-500">Hub</span>
        </a>
        {/* navLink */}
        <ul className="hidden lg:flex gap-8 items-center font-bold">
          {link.map((item) => {
            return (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="hover:text-orange-500
                  transition-colors"
                >
                  {item.name}
                </a>
              </li>
            );
          })}
           <li>
                <button
                  type="button"
                  onClick={handleOpenLogin}
                  className=" bg-orange-500 hover:bg-orange-600 text-white px-4 py-1 rounded-md text-xl font-semibold transition cursor-pointer"
                >
                  Login
                </button>
              </li>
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
              {link.map((item) => (
                <li key={item.name} onClick={() => setShow(false)}>
                  <a href={item.href}>{item.name}</a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={handleOpenLogin}
                  className="mt-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-2.5 rounded-md text-xl font-semibold transition cursor-pointer"
                >
                  Login
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
