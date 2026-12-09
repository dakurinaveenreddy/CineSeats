import React from "react";
import { assets } from "../assets/assets";

const Footer2 = () => {
  return (
    <footer className="flex flex-col justify-end bg-black mt-40 pt-10 px-4 sm:px-6 lg:px-8 overflow-hidden w-full">
      <div className="w-full max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between gap-y-12 lg:gap-x-8">
          <div className="w-full md:w-[45%] lg:w-[35%] flex flex-col items-start text-left">
            <img
              src={assets.logo}
              width="157"
              height="40"
              viewBox="0 0 157 40"
              fill="none"
            ></img>

            <div className="w-full max-w-52 h-0.5 mt-8 bg-linear-to-r from-[#24212D] to-[#24212D]/0"></div>
            <p className="text-sm text-white/60 mt-6 max-w-[400px] leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua,
              continuing through the standard passage to its conclusion.
            </p>
            <div className="flex gap-5">
              <img className="pt-5 h-16" src={assets.googlePlay} />
              <img className="pt-5" src={assets.appStore} />
            </div>
          </div>

          <div className="w-[45%] md:w-[45%] lg:w-[15%] flex flex-col items-start text-left">
            <h3 className="text-sm text-white font-medium">Company</h3>
            <div className="flex flex-col gap-2 mt-6">
              <a
                href="#"
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                Home
              </a>
              <a
                href="#"
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                About us
              </a>
              <a
                href="#"
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                Contact us
              </a>
              <a
                href="#"
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
            </div>
          </div>

          <div className="w-[45%] md:w-[45%] lg:w-[15%] flex flex-col items-start text-left">
            <h3 className="text-sm text-white font-medium">Get in touch</h3>
            <div className="flex flex-col gap-2 mt-6">
              <a className="text-sm text-white/60 hover:text-white transition-colors">
                +1-123456789
              </a>
              <a className="text-sm text-white/60 hover:text-white transition-colors">
                QuickShow@Contact.com
              </a>
            </div>
          </div>
        </div>

        <div className="w-full h-0.5 mt-16 mb-4 bg-linear-to-r from-[#24212D]/0 via-[#24212D] to-[#24212D]/0"></div>

        <div className="flex flex-wrap sm:flex-row items-center justify-between gap-y-4 gap-x-2 relative z-10">
          <p className="text-xs text-white/60">
            Copyright 2026 © QuickShow.All Right Reserved
          </p>
          <div className="flex items-center gap-6 text-right"></div>
        </div>

        <div className="w-full flex justify-center mt-6 md:mt-12 md:mb-[-0.5%]">
          <h1 className="text-center font-extrabold tracking-tighter leading-[0.70] text-zinc-900 text-[clamp(4.5rem,17.5vw,25rem)] pointer-events-none select-none">
            QuickShow
          </h1>
        </div>
      </div>
    </footer>
  );
};

export default Footer2;
