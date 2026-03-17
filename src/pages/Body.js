import React from "react";

const Body = () => {
  return (
    <div>
      <section className="text-gray-600 body-font">
        <div className="container px-5 py-24 mx-auto">
          <div className="flex flex-col text-center w-full mb-20">
            <h2 className="text-lg text-purple-600 tracking-widest font-medium title-font mb-1 font-serif italic uppercase transform transition-all duration-500 hover:scale-105">
              Why We Are Your Best Event Booking Partner
            </h2>
            <h2 className="sm:text-3xl text-2xl font-semibold title-font mb-4 text-gray-900 font-serif text-center transform transition-all duration-500 hover:text-purple-600">
              The Ultimate Event Booking Experience
            </h2>
            <p className="lg:w-2/3 mx-auto leading-relaxed text-base font-serif text-black opacity-80 hover:opacity-100 transform transition-all duration-500">
              At EventBooking, we believe events should be personalized to meet
              the unique needs of the host. We take the time to understand your
              vision, budget, and requirements, ensuring your event exceeds expectations.
            </p>
            <p className="w-full font-serif text-black justify-center mt-6 opacity-80 hover:opacity-100 transform transition-all duration-500">
              We focus on attention to detail, professionalism, and creating unforgettable
              experiences. Our goal is to deliver seamless and memorable events for you and
              your guests to cherish for years.
            </p>
          </div>

          <div className="flex flex-row justify-center gap-6 flex-wrap">
            <div className="w-full sm:w-1/4 px-6 py-8 transform transition-all duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-purple-300 hover:to-purple-700 hover:text-white  shadow-xl rounded-lg bg-white hover:shadow-2xl space-y-4">
              <h3 className="text-lg sm:text-xl text-gray-900 font-medium title-font font-sans mb-2 text-center transform transition-all duration-500 hover:text-white">
                Servant Heart
              </h3>
              <p className="leading-relaxed text-base mb-4 font-serif text-black text-center opacity-80 hover:opacity-100 transform transition-all duration-500">
                Our business model is built on providing value, where we put our clients' needs first. A Servant’s Heart is crucial to our core values.
              </p>
            </div>
            <div className="w-full sm:w-1/4 px-6 py-8 transform transition-all duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-purple-300 hover:to-purple-700 hover:text-white shadow-xl rounded-lg bg-white hover:shadow-2xl space-y-4">
              <h3 className="text-lg sm:text-xl text-gray-900 font-medium title-font mb-2 text-center transform transition-all duration-500 hover:text-white">
                Innovator’s Mind
              </h3>
              <p className="leading-relaxed text-base mb-4 text-black text-center font-serif opacity-80 hover:opacity-100 transform transition-all duration-500">
                EventBooking was born from innovative ideas and has grown with the relentless pursuit of excellence and creative problem solving.
              </p>
            </div>
            <div className="w-full sm:w-1/4 px-6 py-8 transform transition-all duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-purple-300 hover:to-purple-700 hover:text-white shadow-xl rounded-lg bg-white hover:shadow-2xl space-y-4">
              <h3 className="text-lg sm:text-xl text-gray-900 font-medium title-font mb-2 text-center transform transition-all duration-500 hover:text-white">
                Playful Spirit
              </h3>
              <p className="leading-relaxed text-base mb-4 hover:text-white text-black font-serif opacity-80 hover:opacity-100 text-center transform transition-all duration-500">
                Enthusiasm fuels success! A playful spirit is contagious and drives our team to create joyful and impactful experiences.
              </p>
            </div>
            <div className="w-full sm:w-1/4 px-6 py-8 transform transition-all duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-purple-300 hover:to-purple-700 hover:text-white shadow-xl rounded-lg bg-white hover:shadow-2xl space-y-4">
              <h3 className="text-lg sm:text-xl text-gray-900 font-medium title-font mb-2 text-center transform transition-all duration-500 hover:text-white">
                Owner’s Grit
              </h3>
              <p className="leading-relaxed text-base mb-4 hover:text-white text-black font-serif opacity-80 hover:opacity-100 text-center transform transition-all duration-500">
                "Owner’s Grit" represents the commitment to taking full ownership and pride in delivering exceptional service and software.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Body;
