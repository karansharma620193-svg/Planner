import { useEffect, useState } from "react";
import Image from "next/image";

export default function HeroSection() {
  const [displayText, setDisplayText] = useState("");

  const text = "Experience Unforgettable Moments: Book Your Next Event Today!";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText((prev) => prev + text[index]);
      index += 1;
      if (index === text.length) {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative bg-gray-900">
      <div className="absolute inset-0">
        <Image
          className="w-full h-full object-cover"
          src="/hero-bg.webp"
          alt="Hero Background"
          layout="fill"
        />
        <div className="absolute inset-0 bg-gray-900 opacity-75"></div>
      </div>
      <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
        {/* Animated Text */}
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl font-serif animate-typewriter">
          {displayText}
        </h1>
        {/* Description Text */}
        <p className="mt-6 max-w-3xl text-lg sm:text-xl text-gray-300 font-serif animate-fadeInDelay">
          Book Memorable Experiences Today: Discover{" "}
          <span>
            {" "}
            and Book Your Next Event with Ease on Our Platform - Your One-Stop
            Shop for Unforgettable Adventures.
          </span>
        </p>
        <div className="mt-12">
          <a
            href="https://wa.me/9065683771?text=I'm%20interested%20in%20booking%20an%20event."
            className="inline-block bg-white py-3 px-6 font-bold text-lg text-gray-900 rounded-full shadow-md hover:shadow-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 animate-fadeInDelay"
            target="_blank" // Opens WhatsApp in a new tab or app
            rel="noopener noreferrer" // Ensures security when opening external links
          >
            <button>Book Now</button>
          </a>
        </div>
      </div>
    </div>
  );
}
