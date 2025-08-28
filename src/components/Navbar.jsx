import { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-purple-50 via-white to-[#d4e0fc] relative">
      <div className="flex items-center gap-2">
        <span className="font-bold text-xl bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
          Klean
        </span>
      </div>

      <ul className="hidden md:flex gap-8 text-sm text-gray-700">
        {["Home", "Service", "Works", "Contact"].map((item) => (
          <li key={item}>
            <Link
              className="flex items-center gap-1 cursor-pointer hover:text-blue-600 transition"
              to={item === "Home" ? "/" : `/${item}`}
            >
              {item}
              <svg
                className="w-3 h-3 text-gray-500"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m19 9-7 7-7-7"
                />
              </svg>
            </Link>
          </li>
        ))}
      </ul>

      <div className="hidden md:flex items-center gap-4 text-sm">
        <button className="text-[#628ff4] font-bold">Log In</button>
        <button className="px-4 py-2 rounded-xl bg-white shadow-md shadow-blue-200 font-bold">
          <span className="bg-gradient-to-r from-[#b683df] to-[#628ff4] bg-clip-text text-transparent">
            Sign Up
          </span>
        </button>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden flex flex-col gap-1.5"
      >
        <span className="w-6 h-0.5 bg-[#b683df]"></span>
        <span className="w-6 h-0.5 bg-[#b683df]"></span>
        <span className="w-6 h-0.5 bg-[#b683df]"></span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md border-t border-gray-200 flex flex-col items-center py-6 md:hidden z-50">
          <ul className="flex flex-col gap-6 text-lg text-gray-700">
            {["Home", "Service", "Works", "Contact"].map((item) => (
              <li key={item}>
                <Link
                  onClick={() => setIsOpen(false)}
                  to={item === "Home" ? "/" : `/${item}`}
                  className="hover:text-blue-600 transition"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 mt-6 w-4/5">
            <button className="text-[#628ff4] font-bold border border-[#628ff4] py-2 rounded-lg">
              Log In
            </button>
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#b683df] to-[#628ff4] text-white font-bold">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
