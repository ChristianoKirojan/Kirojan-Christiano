import React from "react";

const Header = () => {
  return (
    <header className="bg-white shadow-md py-4">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img
            src="/unklab.jpg"
            alt="Logo Universitas Klabat"
            className="w-12 h-12 object-cover rounded-full"
          />
          <h1 className="text-2xl font-bold text-gray-800">Universitas Klabat</h1>
        </div>
        <nav className="space-x-4">
          <a href="#home" className="text-gray-700 hover:text-blue-500">
            Home
          </a>
          <a href="#profile" className="text-gray-700 hover:text-blue-500">
            Profile
          </a>
          <a href="#experience" className="text-gray-700 hover:text-blue-500">
            Experience
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
