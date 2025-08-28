import React from "react";

export default function CardService({ title, text, image }) {
  return (
    <div>
      <div className="border-2 border-[#bed1f37c] rounded-2xl backdrop-blur bg-[#628ff4]/10 h-full">
        <div className="flex justify-center items-center py-8">
          <img src={image} alt="" className="w-[40%]"></img>
        </div>
        <div className="space-y-5 p-6">
          <h3 className="text-xl font-medium">{title}</h3>
          <p className="text-sm text-gray-700">{text}</p>
          <button className="text-[#628ff4] font-bold flex items-center gap-1">
            Learn More
            <svg
              class="w-6 h-6 text-[#628ff4] dark:text-white"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 12H5m14 0-4 4m4-4-4-4"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
