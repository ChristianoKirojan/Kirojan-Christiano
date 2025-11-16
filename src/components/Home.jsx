import React from "react";
import RestAPI from "../RestAPI";

const Home = () => {
  return (
    <main className="container mx-auto mt-8 px-6 space-y-6" id="home">
      <section className="bg-blue-50 p-6 rounded-lg shadow-md flex items-start gap-6">
        
        <img
          src="/pic.jpg"
          alt="Christiano Lovely"
          className="w-24 h-24 rounded-full object-cover"
        />
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Kirojan, Christiano Lovely
          </h2>
          <ul className="text-gray-700 list-disc list-inside">
            <li>Fakultas Ilmu Komputer</li>
            <li>Informatika</li>
          </ul>
        </div>
      </section>

      <section className="bg-green-50 p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Skills</h3>
        <ul className="list-disc list-inside text-gray-700">
          <li>Mobile Legend</li>
          <li>Rules of Survival</li>
          <li>Responsive Design & Accessibility</li>
          <li>PUBG</li>
          <li>Arena of Valor</li>
          <li>Valorant</li>
        </ul>
      </section>

      <section className="bg-yellow-50 p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Projects</h3>
        <p className="text-gray-700">
          Mid exam project where this project creates a website about ourselves
        </p>
      </section>

      <section className="bg-gray-50 p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Profile
        </h3>
        <RestAPI />
      </section>
    </main>
  );
};

export default Home;
