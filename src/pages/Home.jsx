import React from "react";

export default function Home() {
  return (
    <div className="">
      <div
        className="relative bg-cover bg-center bg-no-repeat lg:hidden"
        style={{ backgroundImage: "url('./1.home/illustration1.png')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/70 to-white/50"></div>

        <section className="relative z-10 max-w-xl mx-auto px-6 py-16 text-center space-y-6">
          <h1
            className="text-4xl font-extrabold sm:text-5xl
      bg-gradient-to-r from-[#b683df] to-[#628ff4] bg-clip-text text-transparent"
          >
            Bootstrap 5 theme
          </h1>
          <h2 className="mt-3 text-2xl sm:text-3xl font-medium text-slate-700">
            crafted by{" "}
            <span className="font-semibold text-slate-900">ThemeWagon</span>
          </h2>
          <p className="mt-5 text-slate-600 text-base sm:text-lg">
            ThemeWagon offers a wide array of category-oriented Free and Premium
            Bootstrap HTML Templates and Themes.
          </p>
          <button className="rounded-2xl mt-6 cursor-pointer px-8 py-3 text-base font-semibold shadow-lg transition hover:scale-105 bg-gradient-to-r from-[#af84e1] to-[#658ff3] text-white">
            Check Demo
          </button>
        </section>
      </div>

      <div className="hidden lg:flex w-full">
        <section className="w-1/2 pr-10 space-y-5 px-16 pb-5">
          <h1
            className="text-3xl xl:text-6xl font-extrabold mt-20
      bg-gradient-to-r from-[#b683df] to-[#628ff4] bg-clip-text text-transparent"
          >
            Bootstrap 5 theme
          </h1>

          <h2 className="mt-3 text-2xl font-medium text-slate-700">
            crafted by{" "}
            <span className="font-semibold text-slate-900">ThemeWagon</span>
          </h2>

          <p className="mt-5 max-w-lg text-slate-600 text-lg leading-relaxed">
            We’ve spent the last 7 years helping over{" "}
            <span className="text-blue-600 font-semibold">
              1 million people
            </span>{" "}
            like yourself to create stunning websites with minimum effort.
          </p>

          <button className="rounded-xl mt-6 cursor-pointer px-8 py-3 text-base font-semibold shadow-lg transition hover:scale-105 bg-gradient-to-r from-[#af84e1] to-[#658ff3] text-white">
            Check Demo
          </button>
        </section>

        <div className="w-1/2 flex justify-end">
          <img
            src="./1.home/illustration1.png"
            alt="Hero Illustration"
            className="w-full max-w-2xl"
          />
        </div>
      </div>

      <section className="my-16 w-full flex flex-col items-center justify-center px-6">
        <hr className="border-t-2 border-gray-200 w-[70%] mb-10" />

        <ul className="grid grid-cols-5 gap-4 place-items-center lg:px-20 sm:gap-14 w-full">
          <li className="flex justify-center">
            <img
              src="./1.home/google.png"
              alt="Google"
              className="h-8 sm:h-10 md:h-12 object-contain"
            />
          </li>
          <li className="flex justify-center">
            <img
              src="./1.home/netflix.png"
              alt="Netflix"
              className="h-8 sm:h-10 md:h-12 object-contain"
            />
          </li>
          <li className="flex justify-center">
            <img
              src="./1.home/microsoft.png"
              alt="Microsoft"
              className="h-8 sm:h-10 md:h-12 object-contain"
            />
          </li>
          <li className="flex justify-center">
            <img
              src="./1.home/mailbuster.png"
              alt="Mailbuster"
              className="h-8 sm:h-10 md:h-12 object-contain"
            />
          </li>
          <li className="flex justify-center">
            <img
              src="./1.home/themewagon.png"
              alt="ThemeWagon"
              className="h-8 sm:h-10 md:h-12 object-contain"
            />
          </li>
        </ul>
        <hr className="border-t-2 border-gray-200 w-[70%] mt-10" />
      </section>
    </div>
  );
}
