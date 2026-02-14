import { useEffect, useState } from "react";
import image from "../assets/image.png"
const CompletePage = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative bg-gray-100 min-h-screen flex flex-col justify-between">

      {/* Hero Area */}
      <div className="flex-1 flex items-end justify-end relative overflow-hidden">

        {/* Image */}
        <img
          src={image}   // 👈 yaha apni image daal dena
          alt="Professional"
          className="w-full sm:w-[60%] md:w-[50%] lg:w-[40%] object-contain"
        />

      </div>

      {/* Footer Bar */}
      <div className="bg-black text-white text-sm py-6 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto text-center sm:text-left">
          Designed by <span className="font-semibold">Elegant Themes</span> | Powered by <span className="font-semibold">WordPress</span>
        </div>
      </div>

      {/* Scroll To Top Button */}
      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed right-6 bottom-20 bg-gray-500 hover:bg-gray-600 text-white w-10 h-10 rounded-md flex items-center justify-center shadow-md transition"
        >
          ↑
        </button>
      )}
    </div>
  );
};

export default CompletePage;
