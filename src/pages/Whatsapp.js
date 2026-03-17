import React from 'react';
import { FaWhatsapp } from "react-icons/fa6";
const FloatingWhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/9065683771" // Replace with your WhatsApp number
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 left-5 bg-green-500 text-white rounded-full z-50 p-4 shadow-lg hover:bg-green-600 transition-all duration-300 flex items-center justify-center"
    >
      <FaWhatsapp className="w-6 h-6" /> {/* WhatsApp Icon from react-icons */}
    </a>
  );
};

export default FloatingWhatsAppButton;
