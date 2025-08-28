import React from "react";

export default function UiUx() {
  return (
    <section className="diseño-Ux flex flex-col gap-16 p-8 justify-center items-center w-full">
      <div className="flex flex-col lg:flex-row justify-center items-center w-[70%] gap-8">
        <img src="/3.details/illustration3.png" alt="" className="w-100"></img>
        <div className=" space-y-6">
          <h3 className="text-2xl lg:text-3xl font-semibold">
            A creative team which builds stunning UI/UX
          </h3>
          <p>
            Today, I’d like to show you some incredible Sign Up screen app UI
            ideas and concepts that offer a modern user experience. The most
            stunning, cutting-edge UI/UX.{" "}
          </p>
          <p>
            Klean is a free Bootstrap 5 template for multipurpose landing pages.
            This design is a perfect choice, carefully curated by{" "}
            <strong>ThemeWagon</strong>
          </p>
          <button className="bg-gradient-to-r  from-[#b683df] to-[#628ff4] p-0.5 rounded-xl cursor-pointer ">
            <div className="bg-white rounded-xl py-2 px-4">
              <div className="bg-gradient-to-r  from-[#b683df] to-[#628ff4] bg-clip-text font-bold text-transparent">
                Read More
              </div>
            </div>
          </button>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row justify-center items-center w-[70%] gap-8">
        <div className="space-y-6">
          <h3 className="text-2xl md:text-3xl font-semibold">
            Devoted to defining the cutting edge
          </h3>
          <p>
            “This new creation is cutting-edge technology,” says the researcher,
            “whose study originates from a business at the forefront of space
            science.”{" "}
          </p>
          <p>
            Klean is a free Bootstrap 5 template for multipurpose landing pages.
            This design is a perfect choice, carefully curated by
            <strong>ThemeWagon</strong>
          </p>
          <button className="bg-gradient-to-r  from-[#b683df] to-[#628ff4] p-0.5 rounded-xl cursor-pointer ">
            <div className="bg-white rounded-xl py-2 px-4">
              <div className="bg-gradient-to-r  from-[#b683df] to-[#628ff4] bg-clip-text font-bold text-transparent">
                Read More
              </div>
            </div>
          </button>
        </div>
        <img src="/3.details/illustration6.png" alt="" className="w-100"></img>
      </div>
    </section>
  );
}
