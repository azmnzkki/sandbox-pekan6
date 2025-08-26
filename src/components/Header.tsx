"use client";

import { useState } from "react";
import Image from "next/image";

export default function Header() {
  const [menuOpen, setMenuopen] = useState(false);

  return (
    <header className="fixed top-0 lef-0 w-full z-50 transition-all px-12 py-6 bg-[#001112] ">
      <nav className="hidden md:flex space-x-8 justify-between">
        <div className="logo cursor-pointer">
          <Image src="/image/logo.png" width={30} height={30} alt="Logo" />
        </div>
        <ul className="flex space-x-6">
          <li className="text-white cursor-pointer hover:underline underline-offset-2 font-medium">
            New Arrival
          </li>
          <li className="text-white cursor-pointer hover:underline underline-offset-2 font-medium">
            Collection
          </li>
          <li className="text-white cursor-pointer hover:underline underline-offset-2 font-medium">
            Table
          </li>
          <li className="text-white cursor-pointer hover:underline underline-offset-2 font-medium">
            Bed
          </li>
          <li className="text-white cursor-pointer hover:underline underline-offset-2 font-medium">
            Chair
          </li>
        </ul>
      </nav>

      {/* MOBILE MENU */}
      <button
        className="md:hidden p-2 focus:outline-none"
        onClick={() => setMenuopen(!menuOpen)}
      >
        <span className="block w-6 h-0.5 bg-gray-800 mb-1"></span>
        <span className="block w-6 h-0.5 bg-gray-800 mb-1"></span>
        <span className="block w-6 h-0.5 bg-gray-800 mb-1"></span>
        <span className="block w-6 h-0.5 bg-gray-800 mb-1"></span>
        <span className="block w-6 h-0.5 bg-gray-800 "></span>
      </button>

      {/* MOBILE DROPDOWN */}
      {menuOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-md shadow-md">
          <ul className="flex flex-col items-center space-y-4 py-4">
            <li className="text-white cursor-pointer">New Arrival</li>
            <li className="text-white cursor-pointer">Collection</li>
            <li className="text-white cursor-pointer">Table</li>
            <li className="text-white cursor-pointer">Bed</li>
            <li className="text-white cursor-pointer">Chair</li>
          </ul>
        </div>
      )}
    </header>
  );
}
