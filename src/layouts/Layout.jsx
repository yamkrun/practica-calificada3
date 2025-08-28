import { Outlet } from "react-router";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
export default function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <div className='bg-[url("/footer/image1.png")] bg-cover bg-center w-full'>
        <section className="flex flex-col items-center text-center gap-6 px-6 py-16 bg-gradient-to-b from-[#f8f9ff]/30 to-[#fefefe]/30">
          <h2 className="text-2xl md:text-4xl p-2 font-bold bg-gradient-to-r from-[#b683df] to-[#628ff4] bg-clip-text text-transparent">
            Exclusively by ThemeWagon
          </h2>
          <p className="max-w-2xl text-gray-600 text-base md:text-lg">
            Klean is an elegant HTML5 template and a perfect starting point for
            your next SaaS oriented site, carefully curated by ThemeWagon
          </p>
          <button className="px-6 md:px-8  py-3 bg-gradient-to-r from-[#b683df] to-[#628ff4] text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition">
            Download Free
          </button>
        </section>
      </div>
      <Footer />
    </>
  );
}
