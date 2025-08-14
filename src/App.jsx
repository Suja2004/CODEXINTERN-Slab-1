import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Translator from "./pages/Translator";
import RandomString from "./pages/RandomString";

export default function App() {
  return (
    <div className="min-h-screen p-6 dark:bg-[#030a1b] dark:text-[#cbd5e1] w-full">
      <header className="mb-6">
        <nav className="flex gap-4 items-center justify-between p-4 shadow-lg shadow-gray-200 dark:shadow-[#0f172a] rounded-lg bg-white dark:bg-[#010a1f]">
          <NavLink
            to="/"
            className="text-3xl font-semibold text-violet-700"
          >
            Tranzo
          </NavLink>
          <div>
            <NavLink
              to="/translate"
              className={({ isActive }) =>
                `text-lg px-3 py-1 rounded relative transition-all duration-200 ease-in-out 
     hover:text-violet-600 hover:scale-105 
     ${isActive ? "text-violet-500 font-semibold after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-violet-500 after:scale-x-100 after:transition-transform after:duration-300" : "after:scale-x-0"}`
              }
            >
              Translator
            </NavLink>

            <NavLink
              to="/random"
              className={({ isActive }) =>
                `text-lg px-3 py-1 rounded relative transition-all duration-200 ease-in-out 
     hover:text-violet-600 hover:scale-105 
     ${isActive ? "text-violet-500 font-semibold after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-violet-500 after:scale-x-100 after:transition-transform after:duration-300" : "after:scale-x-0"}`
              }
            >
              Random
            </NavLink>
          </div>
        </nav>
      </header>

      <main className="mx-auto p-6 w-full h-full grid place-items-center">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/translate" element={<Translator />} />
          <Route path="/random" element={<RandomString />} />
        </Routes>
      </main>
    </div>
  );
}
