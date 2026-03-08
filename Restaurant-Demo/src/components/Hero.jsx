import { useState } from "react"
import background from "../images/hero-restaurant.jpg"


function Hero() {
  return (
    <section className="relative w-full">
      <div className="">
        <img src={background} alt="" className="h-160 w-full object-cover" />
      </div>

      <div className="absolute text-center justify-center top-0 left-0 w-full h-full flex items-center z-50">
        <div className="relative w-200 h-100 justify-center items-center z-10 mx-auto px-4 flex flex-col">
          <p className="capitalize text-[#c2bfbe] font-bold text-sm tracking-[0.3em] mb-6">
            FINE DINING EXPERIRNCE
          </p>
          <h2 className="text-7xl text-white font-serif leading-tight mb-6">
            Where culinary artistry meets timeless elegance
          </h2>
          <p className="text-[#c2bfbe] text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Discover an unforgettable dining experience crafted with passion,
            precision, and the finest seasonal ingredients.
          </p>
        </div>
      </div>
      <div className="bg-over bg-opacity-50 h-full w-full absolute top-0 left-0 z-10"></div>
    </section>
  );
}
export default Hero