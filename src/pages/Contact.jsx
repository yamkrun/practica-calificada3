import React from "react";
import Form from "../components/Form";
import ContactCard from "../components/ContactCard";

export default function Contact() {
  return (
    <>
      <section className="contact-us my-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 m-4">Contact Us</h2>
        </div>
        <div className="relative mt-16 md:h-[400px] flex justify-center items-center">
          <img
            src="/7.contact/image1.png"
            alt=""
            className="absolute right-0 h-full hidden sm:flex  w-[65%] "
          ></img>
          <div className="flex flex-col place-items-center gap-3 sm:flex-row lg:w-[60%]">
            <Form />
            <ContactCard className="hidden sm:flex flex-col" />
          </div>
        </div>
      </section>
      <div className='bg-[url("/7.contact/image1.png")] flex sm:hidden bg-cover bg-center mt-8 p-4 justify-center '>
        {" "}
        <ContactCard />
      </div>
    </>
  );
}
