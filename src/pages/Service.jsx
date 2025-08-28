import React from "react";
import CardService from "../components/CardService";
import CardsFeature from "../components/CardsFeature";
import UiUx from "../components/UiUx";

export default function Service() {
  return (
    <>
      <section className="flex justify-center items-center flex-col">
        <div className="text-center lg:w-[35%] w-[70%]">
          <h2 className="text-2xl font-bold text-gray-800 m-4">Service</h2>
          <p className="text-sm text-gray-700">
            We offer youth with chances for career development in their
            practice. We also support a wide range of services to ensure client
            satisfaction
          </p>
        </div>
        <img
          src="/2.services/illustration1.png"
          alt=""
          className="z-10 w-[200px] absolute left-[10%] top-[16%]"
        ></img>
        <div className="flex justify-center z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:w-[60%] gap-4 m-8">
            <CardService
              title={"Send Texts Instantly"}
              image={"/2.services/icon1.png"}
              text={
                "Financial planning, forecasting and adjusting rapidly with customer demands and budgets."
              }
            />
            <CardService
              title={"Better Organized"}
              image={"/2.services/icon2.png"}
              text={
                "Latest technology and experienced guidance, trained HR specialists to keep updated."
              }
            />
            <CardService
              title={"Analytical Statistics"}
              image={"/2.services/icon3.png"}
              text={
                "Messages, real-time reminders, memos, and many more will keep your team in sync."
              }
            />
          </div>
        </div>
      </section>
      <section className="features flex justify-center items-center flex-col">
        <div className="text-center lg:w-[35%] w-[70%]">
          <h2 className="text-2xl font-bold text-gray-800 m-4">Features</h2>
          <p className="text-sm text-gray-700">
            We provide a number of excellent features that will undoubtedly
            improve the user experience. We also provide a better support
            system.
          </p>
        </div>
        <div className="grid  grid-cols-2 lg:grid-cols-3 my-8 w-[90%] md:w-[70%] lg:w-[60%]">
          <CardsFeature
            image={"/4.features/icon1.png"}
            title={"Encrypted Mail"}
            text={"A process of encrypting email communications."}
          />

          <CardsFeature
            image={"/4.features/icon2.png"}
            title={"Display Sharing"}
            text={"With other participants, you may share your screen."}
          />
          <CardsFeature
            image={"/4.features/icon3.png"}
            title={"Private Notebook"}
            text={"Private Notebook is an application that is protected."}
          />
          <CardsFeature
            image={"/4.features/icon4.png"}
            title={"App App Assistance"}
            text={"App Assistant is quickly and effectively ran the system."}
          />
          <CardsFeature
            image={"/4.features/icon5.png"}
            title={"Multiple Printing"}
            text={"Our canvas prints are crafted on top-notch canvas."}
          />
          <CardsFeature
            image={"/4.features/icon6.png"}
            title={"Free Sketch"}
            text={"Our canvas prints are crafted on top-notch canvas."}
          />
        </div>
      </section>
      <UiUx />
    </>
  );
}
