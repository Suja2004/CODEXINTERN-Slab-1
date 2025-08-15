import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Translator from "./pages/Translator";
import RandomString from "./pages/RandomString";
import { Menu, X } from "lucide-react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const linkClass = ({ isActive }) =>
    `block text-lg px-3 py-2 rounded transition-all duration-200 ease-in-out 
     hover:text-violet-600 ${isActive ? "text-violet-500 font-semibold" : ""}`;

  return (
    <div className="min-h-screen dark:bg-[#030a1b] dark:text-[#cbd5e1] w-full">
      <header className="mb-6">
        <nav className="flex items-center justify-between p-4 shadow-lg shadow-gray-200 dark:shadow-[#0f172a] rounded-lg bg-white dark:bg-[#010a1f] relative">
          <NavLink to="/" className="text-3xl font-semibold text-violet-700">
            Tranzo
          </NavLink>

          <div className="hidden md:flex gap-4">
            <NavLink to="/translate" className={linkClass}>
              Translator
            </NavLink>
            <NavLink to="/random" className={linkClass}>
              Random
            </NavLink>
          </div>

          <div className="md:hidden">
            {isMenuOpen ? (
              <X
                className="w-6 h-6 cursor-pointer text-violet-500"
                onClick={() => setIsMenuOpen(false)}
              />
            ) : (
              <Menu
                className="w-6 h-6 cursor-pointer text-violet-500"
                onClick={() => setIsMenuOpen(true)}
              />
            )}
          </div>

          {isMenuOpen && (
            <div className="absolute w-full top-full right-0 mt-2 bg-white dark:bg-[#010a1f] rounded-lg shadow-lg flex flex-col text-center md:hidden z-1">
              <NavLink
                to="/translate"
                className={linkClass}
              >
                Translator
              </NavLink>
              <NavLink
                to="/random"
                className={linkClass}
              >
                Random
              </NavLink>
            </div>
          )}
        </nav>
      </header>

      <main className="mx-auto p-6 w-full h-full grid place-items-center">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/translate" element={<Translator />} />
          <Route path="/random" element={<RandomString />} />
        </Routes>
      </main>

      <footer className="p-6 w-full text-center bg-white/60 dark:bg-[#030a1b]/60 md:fixed md:bottom-0">
        <a
          className="text-md text-violet-500 dark:text-violet-400"
          href="https://sujankumark.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          © 2025 Tranzo. All rights reserved.
        </a>
      </footer>
    </div>
  );
}
