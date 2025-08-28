import React from "react";
const images = [
  "/5.projects/image1.png",
  "/5.projects/image2.png",
  "/5.projects/image3.png",
  "/5.projects/image4.png",
  "/5.projects/image5.png",
  "/5.projects/image6.png",
];
const imgTeam = [
  { image: "/6.team/image1.png", name: "Jonathan Doe", rol: "CEO" },
  {
    image: "/6.team/image2.png",
    name: "Matthew Paul",
    rol: "Senior Developer",
  },
  {
    image: "/6.team/image3.png",
    name: "Jonathan Smith",
    rol: "Developer",
  },
  {
    image: "/6.team/image4.png",
    name: "Jonathan Paul",
    rol: "Designer",
  },
];
export default function Works() {
  return (
    <div>
      <section className="flex justify-center items-center flex-col">
        <div className="text-center lg:w-[35%] w-[70%]">
          <h2 className="text-2xl font-bold text-gray-800 m-4">Our Projects</h2>
          <p className="text-sm text-gray-700">
            A project is a single or team activity, combining research and
            design with best effort. Here are some of our team's projects.
          </p>
        </div>
        <div className="columns-3 w-[60%] my-8 px-4 py-2 border-2 border-[#fcfdfdb2] rounded-2xl backdrop-blur bg-[#628ff4]/10">
          {images.map((img) => (
            <img src={img} alt="" className="py-2"></img>
          ))}
        </div>
        <button className="bg-gradient-to-r  from-[#b683df] to-[#628ff4] p-0.5 rounded-xl cursor-pointer ">
          <div className="bg-white rounded-xl py-2 px-4">
            <div className="bg-gradient-to-r  from-[#b683df] to-[#628ff4] bg-clip-text font-bold text-transparent">
              View More
            </div>
          </div>
        </button>
      </section>
      <section className="our-team flex justify-center items-center flex-col m-10">
        <div className="text-center lg:w-[35%] w-[90%]">
          <h2 className="text-2xl font-bold text-gray-800 m-4">Our Team</h2>
          <p className="text-sm text-gray-700">
            We are a group of design-driven individuals passionate about
            creating user-friendly digital experiences.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 w-[70%] gap-4 my-10">
          {imgTeam.map((card) => (
            <div className="text-center h-full space-y-1">
              <img src={card.image} alt=""></img>
              <h3 className="text-gray-600 text-xl font-bold">{card.name}</h3>
              <p className="text-sm font-medium text-gray-400">{card.rol}</p>
            </div>
          ))}
        </div>
        <button className="bg-gradient-to-r  from-[#b683df] to-[#628ff4] p-0.5 rounded-xl cursor-pointer ">
          <div className="bg-white rounded-xl py-2 px-4">
            <div className="bg-gradient-to-r  from-[#b683df] to-[#628ff4] bg-clip-text font-bold text-transparent">
              Meet the Team
            </div>
          </div>
        </button>
      </section>
    </div>
  );
}
