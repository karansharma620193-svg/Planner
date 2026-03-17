import Head from "next/head";
import Link from "next/link";
import { useState, useEffect } from "react";
import CategoriesofEvent from "./CategoriesofEvent";
import Contact from "./Contact";
import HeroSection from "./HeroSection";
import Mainpage from "./Mainpage";
import Gallery from "./Gallery";
import Body from "./Body";
import Nav from "./Nav";
import Map from "./Map";
import TestiMonials from "./TestiMonials";
import Footer from "./Footer";
import FloatingWhatsAppButton from "./Whatsapp";

const Index = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show the button when the page is scrolled down 300px
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);

    // Clean up the event listener on component unmount
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <>
      <Head>
  <title>Top Event Management Service in Jharkhand & Bokaro - DD Planner</title>
  <meta
    name="description"
    content="DD Planner offers expert event management services in Jharkhand and Bokaro. Book weddings, corporate events, birthday parties, and more. Our team ensures a seamless and memorable experience."
  />
  <link rel="canonical" href="https://planner-alpha.vercel.app/" />
  <meta
    name="keywords"
    content="Event management in Jharkhand, Event planners Bokaro, Wedding planners Jharkhand, Corporate event organizers Bokaro, Party planners Jharkhand, Event booking in Jharkhand, Event booking in Bokaro, Top event planners Bokaro, Best wedding planners Jharkhand, Event management for parties Bokaro, Corporate event planning Jharkhand, Event decorators Bokaro, Best event planners in Bokaro, Wedding planning services Bokaro, Birthday party organizers Jharkhand"
  />
  <meta name="robots" content="index, follow" />
  
  {/* Open Graph meta tags for social media profiles (Facebook & Instagram) */}
  <meta property="og:title" content="Top Event Management Service in Jharkhand & Bokaro - DD Planner" />
  <meta property="og:description" content="Book your events with the best event management service in Jharkhand and Bokaro. We specialize in weddings, corporate events, birthday parties, and more." />
  <meta property="og:image" content="https://planner-alpha.vercel.app/og-image.jpg" />
  <meta property="og:image:alt" content="Event Planning Service - DD Planner" />  {/* Alt text for the image */}
  <meta property="og:url" content="https://planner-alpha.vercel.app/" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:site_name" content="DD Planner" />
  
  {/* Twitter Card meta tags */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:creator" content="@DDPlanner" />  {/* Twitter handle */}
  <meta name="twitter:title" content="Top Event Management Service in Jharkhand & Bokaro - DD Planner" />
  <meta name="twitter:description" content="Book your events with the best event management service in Jharkhand and Bokaro. We specialize in weddings, corporate events, birthday parties, and more." />
  <meta name="twitter:image" content="https://planner-alpha.vercel.app/og-image.jpg" />
  <meta name="twitter:image:alt" content="Event Planning Service - DD Planner" />  {/* Alt text for the image */}
  
  {/* Instagram (Instagram pulls OG data, so no specific meta tags are required) */}
  
  {/* Mobile optimization and additional meta tags */}
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="theme-color" content="#000000" />  {/* Customize the theme color for mobile browsers */}
  
  {/* Favicon for browsers */}
  <link rel="icon" href="/favicon.ico" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
  
</Head>
      <Nav />
      <HeroSection />
      <FloatingWhatsAppButton/>
      <Body />
      <Mainpage />
      <CategoriesofEvent />
      <Gallery />
      <TestiMonials />
      <Contact />
      <Map />
      <Footer />

      {/* Scroll-to-Top Button */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-10 right-10 bg-blue-500 text-white p-4 rounded-full shadow-lg hover:bg-blue-600 transition-all duration-300"
        >
          ↑
        </button>
      )}
    </>
  );
};

export default Index;
