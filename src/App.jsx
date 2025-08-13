import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Translator from "./pages/Translator";
import RandomString from "./pages/RandomString";

export default function App() {
  return (
    <div className="min-h-screen p-6 dark:bg-[#030a1b] dark:text-[#cbd5e1] w-full ">
      <header className="mb-6">
        <nav className="flex gap-4 items-center justify-between p-4 rounded shadow">
          <Link to="/" className="text-3xl font-semibold text-violet-700">Tranzo</Link>
          <div>
            <Link to="/translate" className="text-lg px-3 py-1 rounded hover:text-cyan-600">Translator</Link>
            <Link to="/random" className="text-lg px-3 py-1 rounded hover:text-cyan-600">Random</Link>
          </div>
        </nav>
      </header>

      <main className="mx-autoshadow p-6 w-full h-full grid place-items-center">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/translate" element={<Translator />} />
          <Route path="/random" element={<RandomString />} />
        </Routes>
      </main>
    </div>
  );
}
