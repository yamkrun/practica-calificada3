import React from "react";
import FollowUs from "./FollowUs";
const Company = ["About Us", "Careers", "Blog", "Press"];
const Products = ["Features", "Pricing", "Integrations", "Updates"];
const Support = ["Help Center", "Documentation", "Community", "Contact Us"];
const Legal = ["Privacy Policy", "Terms of Service", "Cookie Policy"];
export default function Footer() {
  return (
    <footer className="border-2 border-[#bed1f37c] backdrop-blur bg-[#628ff4]/10 flex flex-col justify-center items-center">
      <div className="max-w-7xl px-6 py-12 grid grid-cols-2 sm:grid-cols-3 mx-6 lg:grid-cols-5 gap-4">
        <div>
          <h3 className="text-gray-600 font-semibold mb-4">About</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            {Company.map((c) => (
              <li key={c}>
                <a href="#" className="hover:text-gray-800 transition">
                  {c}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-gray-600 font-semibold mb-4">Resources</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            {Products.map((p) => (
              <li key={p}>
                <a href="#" className="hover:text-gray-800 transition">
                  {p}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-gray-600 font-semibold mb-4">Team</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            {Support.map((s) => (
              <li key={s}>
                <a href="#" className="hover:text-gray-800 transition">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-gray-600 font-semibold mb-4">Blog</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            {Legal.map((l) => (
              <li key={l}>
                <a href="#" className="hover:text-gray-800 transition">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <FollowUs />
      </div>

      <div className="text-center text-gray-400 text-sm py-4">
        © {new Date().getFullYear()} Your Company. Made with{" "}
        <span className="text-red-500">♥</span> by ThemeWagon
      </div>
    </footer>
  );
}
