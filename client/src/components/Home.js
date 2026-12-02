import React from 'react';
// import { Link } from "react-router-dom";
import Contact from './Contact';

const Home = () => {
  return (
    <section className="w-full min-h-screen bg-white pt-24">
      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h1 className="text-5xl md:text-6xl font-medium text-gray-900 tracking-wider leading-tight mb-4">
            Hello World !! <br />
            <span className="text-gray-800 font-semi">I am Mirali</span>
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed tracking-wider mb-6">
            CSE graduate | Continuous learner
            <br />
            Exploring, coding & growing through every bug.
          </p>
          <a
            href="/skill/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 text-lg font-medium tracking-wide border border-gray-400 text-gray-800 rounded-full hover:bg-gradient-to-r from-emerald-100 via-green-100 to-gray-100 hover:shadow-md transition-all duration-300"
          >
            Resume
          </a>
        </div>
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
  <div className="rounded-[22px] p-1 bg-gradient-to-r from-emerald-600 via-green-700 to-gray-900 -ml-12 shadow-[0_10px_30px_rgba(5,150,105,0.2)] hover:shadow-[0_35px_100px_rgba(5,150,105,0.7)] transition-shadow duration-500 ease-in-out">
    <div className="rounded-[19px] overflow-hidden bg-white">
      <img
        src="https://res.cloudinary.com/dfqr6qqt0/image/upload/v1796107669/20250623_131725_cctapc.jpg"
        alt="Mirali"
        className="w-64 h-80 md:w-72 md:h-96 object-cover"
      />
    </div>
  </div>
</div>
      </div>
      <Contact />
    </section>
  );
};

export default Home;
