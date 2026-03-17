import React from 'react'
import { Zap, Camera, Aperture, Edit, Feather, Play } from 'react-feather';

const Mainpage = () => {
  return (
    <section className="bg-gray-50 text-gray-600 body-font min-h-screen">
      <div className="container px-5 py-12 sm:py-10 sm:px-2 mx-auto shadow-lg rounded-lg bg-white min-h-full">
        <div className="flex flex-wrap w-full mb-8 sm:mb-12 flex-col items-center text-center">
          <h2 className="sm:text-2xl md:text-3xl text-xl title-font mb-2 text-gray-900 font-bold uppercase font-serif">
            We Provide You the Best Services
          </h2>
          <p className="lg:w-1/2 w-full leading-relaxed font-semibold font-serif text-black opacity-80 hover:opacity-100">
            At a cheaper and valuable price
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {[
            { icon: <Zap />, title: "Decoration", description: "Professionally designed decor at attractive prices." },
            { icon: <Camera />, title: "Photography", description: "Expert candid and traditional photography teams." },
            { icon: <Aperture />, title: "Videography", description: "High-quality traditional and candid videography." },
            { icon: <Edit />, title: "Makeup & Hair Styling", description: "Talented makeup artists who ensure you look your best." },
            { icon: <Feather />, title: "Mehendi", description: "Experienced Mehendi artists who provide a wide range of designs." },
            { icon: <Play />, title: "Entertainment", description: "From DJs to traditional performances, we have high-quality artists." },
          ].map((service, index) => (
            <div key={index} className="p-4">
              <div className="border border-gray-200 p-6 rounded-lg hover:shadow-xl transform transition-all duration-300 hover:scale-105">
                <div className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-yellow-100 text-yellow-500 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-base sm:text-lg text-gray-900 font-medium title-font mb-2">
                  {service.title}
                </h3>
                <p className="leading-relaxed text-sm sm:text-base font-serif text-black opacity-80 hover:opacity-100">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mainpage;
