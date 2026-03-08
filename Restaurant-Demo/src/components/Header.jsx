import { useState } from "react"
import { pageLinks } from "../data";

function Header() {
  return (
    <nav className="h-20 w-full bg-[#c9c7c7] shadow-md fixed top-0 left-0 z-30">
      <div className="max-w-6xl mx-auto items-center  justify-between flex h-full">
        <div className="font-serif text-3xl tracking-tighter">Saveur</div>

        <ul className="flex gap-10 text-[#696160] items-center justify-center left-0">
          {pageLinks.map((pageLink) => {
            const { id, text, href } = pageLink;
            return (
              <li key={id} className="h-12 w-full lg:h-fit lg:w-fit">
                <a
                  href={href}
                  className="lg:py-0 lg:px-0 capitalize tracking-wide transition-all text-grey-1 cursor-pointer text-base hover:text-primary-1 hover:bg-primary-8 lg:hover:bg-transparent
                  lg:hover:text-primary-5 flex w-full h-full items-center pl-2 lg:pl-0"
                >
                  {text}
                </a>
              </li>
            );
          })}
        </ul>

        <button className="bg-black text-white text-l font-serif px-4 py-2">
          Book a Table
        </button>
      </div>
    </nav>
  );
}
export default Header