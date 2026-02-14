import React from "react";
import backgroundImage from "../assets/heroimage.png";
import { MdArrowForwardIos } from "react-icons/md";

const FilterSection = () => {
  return (
    <div
      className="
        relative 
        rounded-2xl 
        overflow-hidden
        my-6 sm:my-10
        h-[250px] 
        sm:h-[350px] 
        md:h-[450px] 
        lg:h-[500px]
        bg-cover 
        bg-center
        flex items-end justify-start
      "
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Dark Overlay (optional subtle effect) */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Button */}
      <button
        className="
          relative
          group 
          cursor-pointer 
          bg-gray-950 
          text-white 
          rounded-md 
          py-3 sm:py-4
          px-6
          w-[90%] 
          sm:w-[60%] 
          md:w-[40%] 
          lg:w-[30%]
          mb-0
          transition-all
        "
      >
        <div className="flex items-center justify-center gap-2 text-sm sm:text-base md:text-lg">
          <span>Explore prime plot</span>
          <span className="hidden group-hover:block transition-all">
            <MdArrowForwardIos />
          </span>
        </div>
      </button>
    </div>
  );
};

export default FilterSection;
