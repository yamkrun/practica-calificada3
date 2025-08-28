import React from "react";

export default function CardsFeature({ image, text, title }) {
  return (
    <div>
      <div className="flex flex-col justify-center text-center m-4 items-center h-[200px]">
        <img src={image} alt="" className="w-[50%]" />
        <h3 className="text-gray-600 text-xl font-bold">{title}</h3>
        <p className="text-sm text-gray-700">{text}</p>
      </div>
    </div>
  );
}
