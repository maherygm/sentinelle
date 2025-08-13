import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";

const menuItems = [
  {
    label: "Epidemie",
    link: "/epidemic/list/" // Mettre un lien si nécessaire
  },
  {
    label: "Simulation",
    link: "/epidemic/simulation/",
  },
  {
    label: "Senty.IA",
    link: "/sentinel/ai",
  },
  {
    label: "Consultation",
    link: "/consultation",
  },
];

export default function Navbar() {
  return (
    <div className="fixed FadeIn z-40 bottom-4 left-1/2 transform -translate-x-1/2 text-white flex items-center rounded-2xl p-2">
      <Link to='/landing/maps' className="bg-slate-500 cursor-pointer transition hover:scale-105 text-[14px] bg-gradient-to-r from-red-500 to-blue-700 text-white mr-4 p-3 w-[140px] text-center rounded-lg text-md">Propagation</Link>
      <div className="bg-white bg-opacity-40 backdrop-blur-sm p-2 flex rounded-xl">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.link}
            className="px-4 border h-[40px] py-2 mx-1 hover:bg-slate-600 hover:text-white bg-gray-200 text-slate-600 rounded-lg text-sm"
          >
            {item.label}
          </Link>
        ))}
        <Link to={'/auth'} className="px-4 w-[120px] hover:scale-110 hover:shadow-2xl hover:shadow-success-700 transition py-2 ml-2 bg-success-500 text-white rounded-lg text-sm">Se connecter</Link>
      </div>
    </div>
  );
}
