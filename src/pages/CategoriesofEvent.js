import React from "react";
import Link from "next/link";

const CategoriesofEvent = () => {
  return (
    <>
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8 text-center uppercase text-gray-900">
          Categories of Events
        </h2>
        <div className="flex flex-wrap justify-center">
          <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 px-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-lg transition transform hover:scale-105 hover:shadow-2xl">
              <img
                src="/wedding.webp"
                alt="Wedding Category"
                className="w-full h-56 object-cover transition-transform duration-300 hover:scale-110"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-center text-gray-800 hover:text-blue-600 transition duration-300">
                  Wedding
                </h3>
                <p className="text-sm mb-4 text-gray-600 font-serif">
                  We would love to help make your special day a truly unforgettable event. Our event booking services can provide everything you need to make your wedding dreams a reality.
                </p>
                <Link href="/events?category=1">
                  <span className="text-blue-900 text-md font-semibold hover:text-blue-600 transition duration-300">
                    Learn More
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 px-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-lg transition transform hover:scale-105 hover:shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1515982200576-f29f11444503?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80"
                alt="Corporate Event"
                className="w-full h-56 object-cover transition-transform duration-300 hover:scale-110"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-center text-gray-800 hover:text-blue-600 transition duration-300">
                  Corporate Event
                </h3>
                <p className="text-sm mb-4 text-gray-600 font-serif">
                  We would be delighted to help you plan and execute a memorable event that reflects your company's style and brand. We have the expertise to make your vision a reality.
                </p>
                <Link href="/events?category=2">
                  <span className="text-blue-900 text-md font-semibold hover:text-blue-600 transition duration-300">
                    Learn More
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 px-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-lg transition transform hover:scale-105 hover:shadow-2xl">
              <img
                src="https://img.freepik.com/free-photo/friends-gathered-celebrate-new-years-party_329181-5710.jpg?w=900&t=st=1681918916~exp=1681919516~hmac=17d35922777bdd94b4a1bc7e16922f72715d60be20c391ca546185d1aca13c54"
                alt="Private Party"
                className="w-full h-56 object-cover transition-transform duration-300 hover:scale-110"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-center text-gray-800 hover:text-blue-600 transition duration-300">
                  Private Party
                </h3>
                <p className="text-sm mb-4 text-gray-600 font-serif">
                  We would love to help you plan and execute a memorable event that reflects your personal style.
                </p>
                <Link href="/events?category=3">
                  <span className="text-blue-900 text-md font-semibold hover:text-blue-600 transition duration-300">
                    Learn More
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 px-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-lg transition transform hover:scale-105 hover:shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1549451371-64aa98a6f660?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NHx8ZXZlbnRzfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=500&q=60"
                alt="Concert Party"
                className="w-full h-56 object-cover transition-transform duration-300 hover:scale-110"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-center text-gray-800 hover:text-blue-600 transition duration-300">
                  Concert Party
                </h3>
                <p className="text-sm mb-4 text-gray-600 font-serif">
                  We would be delighted to help you plan and execute a memorable event that showcases your musical talent and entertains your guest.
                </p>
                <Link href="/events?category=4">
                  <span className="text-blue-900 text-md font-semibold hover:text-blue-600 transition duration-300">
                    Learn More
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 px-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-lg transition transform hover:scale-105 hover:shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80"
                alt="Catering Events"
                className="w-full h-56 object-cover transition-transform duration-300 hover:scale-110"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-center text-gray-800 hover:text-blue-600 transition duration-300">
                  Catering Events
                </h3>
                <p className="text-sm mb-4 text-gray-600 font-serif">
                  We would be delighted to help you plan and impress your guests with our catering and event services.
                </p>
                <Link href="/events?category=5">
                  <span className="text-blue-900 text-md font-semibold hover:text-blue-600 transition duration-300">
                    Learn More
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CategoriesofEvent;
