import React, { useState, useEffect } from "react";
const TestiMonials = () => {
  const testimonials = [
    {
      message:
        "Thank you so much for working around the clock for us and making this event so memorable. The decor was exactly how I imagined, and I couldn't have asked for more perfection.",
    },
    {
      message:
        "Getting Rose on board for our wedding decor was the best decision ever! She was prompt to respond, understood what we wanted, and prepared great options for us to choose from.",
    },
    {
      message:
        "Event Booking made our wedding look fantastic. They gave us ideas right away and helped us envision our big day with ease. Truly professional!",
    },
    {
      message:
        "The team was exceptional! They turned our vague ideas into a beautifully executed event. Highly recommended for any special occasion!",
    },
    {
      message:
        "I am absolutely thrilled with the service provided. The attention to detail and commitment to excellence made our event unforgettable.",
    },
    {
      message:
        "From the initial consultation to the day of the event, the team exceeded all expectations. Everything was handled flawlessly.",
    },
    {
      message:
        "The professionalism and creativity of the team were evident in every detail. Our guests were amazed by how beautiful everything looked.",
    },
    {
      message:
        "We couldn't be happier with the outcome of our wedding. The decor, the ambiance, and the entire process were seamless. Thank you!",
    },
    {
      message:
        "The team took all the stress out of planning our event. Their expertise and dedication shone through every step of the way.",
    },
    {
      message:
        "The event was a dream come true. Thank you for bringing our vision to life and making it even better than we imagined.",
    },
    {
      message:
        "The event was a huge success, and we couldn't have done it without your team's dedication and hard work. Thank you for making it memorable.",
    },
    {
      message:
        "Your attention to detail and commitment to excellence made our event truly special. We are grateful for your outstanding service.",
    },
    {
      message:
        "The professionalism and creativity of your team were evident in every aspect of the event. Our guests were impressed and had a wonderful time.",
    },
    {
      message:
        "We are so grateful for your team's hard work and dedication. The event exceeded our expectations, and we couldn't be happier.",
    },
    {
      message:
        "Your team's expertise and attention to detail made our event seamless and stress-free. We are so thankful for your support.",
    },
    {
      message:
        "The event was a huge success, and we couldn't have done it without your team's dedication and hard work. Thank you for making it memorable.",
    },
    {
      message:
        "Your attention to detail and commitment to excellence made our event truly special. We are grateful for your outstanding service.",
    },
    {
      message:
        "The professionalism and creativity of your team were evident in every aspect of the event. Our guests were impressed and had a wonderful time.",
    },
    {
      message:
        "We are so grateful for your team's hard work and dedication. The event exceeded our expectations, and we couldn't be happier.",
    },
    {
      message:
        "Your team's expertise and attention to detail made our event seamless and stress-free. We are so thankful for your support.",
    },
    // Add more testimonials as needed
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsPerPage = 4;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        if (prevIndex + cardsPerPage >= testimonials.length) {
          return 0;
        } else {
          return prevIndex + cardsPerPage;
        }
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <section className="text-gray-600 body-font">
        <div className="container px-5 py-12 mx-auto">
          <h2 className="text-3xl font-medium title-font mb-8 text-center font-serif text-blue-500">
            See what our Customers say about us
          </h2>
          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-center overflow-hidden mx-auto">
              {testimonials
                .slice(currentIndex, currentIndex + cardsPerPage)
                .map((testimonial, index) => (
                  <div
                    key={index}
                    className="w-full p-4 bg-gray-100 rounded-lg shadow-lg transform transition-transform duration-300 ease-in-out hover:scale-105 hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-500"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      className="block w-5 h-5 text-gray-400 mb-4"
                      viewBox="0 0 975.036 975.036"
                    >
                      <path d="M925.036 57.197h-304c-27.6 0-50 22.4-50 50v304c0 27.601 22.4 50 50 50h145.5c-1.9 79.601-20.4 143.3-55.4 191.2-27.6 37.8-69.399 69.1-125.3 93.8-25.7 11.3-36.8 41.7-24.8 67.101l36 76c11.6 24.399 40.3 35.1 65.1 24.399 66.2-28.6 122.101-64.8 167.7-108.8 55.601-53.7 93.7-114.3 114.3-181.9 20.601-67.6 30.9-159.8 30.9-276.8v-239c0-27.599-22.401-50-50-50zM106.036 913.497c65.4-28.5 121-64.699 166.9-108.6 56.1-53.7 94.4-114.1 115-181.2 20.6-67.1 30.899-159.6 30.899-277.5v-239c0-27.6-22.399-50-50-50h-304c-27.6 0-50 22.4-50 50v304c0 27.601 22.4 50 50 50h145.5c-1.9 79.601-20.4 143.3-55.4 191.2-27.6 37.8-69.4 69.1-125.3 93.8-25.7 11.3-36.8 41.7-24.8 67.101l35.9 75.8c11.601 24.399 40.501 35.2 65.301 24.399z"></path>
                    </svg>
                    <p className="leading-relaxed mb-6 font-sans text-black hover:text-white font-bold">
                      {testimonial.message}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TestiMonials;