import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import arrowL from "../assets/arrow-left.png";
import arrowR from "../assets/arrow-right.png";
import code from "../assets/code.png";
import { projectData } from "../data";

/* -------------------- HOOK -------------------- */
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(
    window.matchMedia("(max-width: 767px)").matches
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const handler = () => setIsMobile(media.matches);
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, []);

  return isMobile;
};

/* -------------------- COMPONENT -------------------- */
const ProjectSlide = () => {
  const [selected, setSelected] = useState(0);
  const slideLength = projectData.length;
  const isMobile = useIsMobile();

  const transition = {
    type: "spring",
    mass: 5,
    stiffness: 500,
    damping: 50,
    restDelta: 0.0001,
  };

  const prev = () =>
    setSelected((p) => (p === 0 ? slideLength - 1 : p - 1));
  const next = () =>
    setSelected((p) => (p === slideLength - 1 ? 0 : p + 1));

  return (
    <div className="flex flex-col w-screen max-w-[640px] md:max-w-[1024px] items-center mt-8 md:mt-24">
      <h1 className="head_text uppercase text-3xl text-center mb-8">
        Project
      </h1>

      {/* -------------------- SLIDER -------------------- */}
      <div className="relative flex flex-col md:flex-row w-full h-auto md:h-[420px] px-6 md:px-0 items-center gap-6 ">

        {/* DESKTOP LEFT ARROW */}
        <button
          className="gradient_color hidden md:flex w-10 h-10 rounded-full items-center justify-center z-20 active:scale-95"
          onClick={prev}
        >
          <img src={arrowL} alt="prev" />
        </button>

        {/* CARD */}
        <div className="flex flex-col md:flex-row w-full shadow-md shadow-gray-200 bg-[#ffffff4d] backdrop-blur-md rounded-3xl overflow-hidden">
          
          {/* LEFT CONTENT */}
          <motion.div
            key={`text-${selected}`}
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={transition}
            className="flex flex-col flex-1 p-6 md:p-8 gap-4"
          >
            <h3 className="head_text text-lg md:text-2xl uppercase">
              {projectData[selected].name}
            </h3>

            <p className="text-xs md:text-base tracking-wider text-justify">
              {projectData[selected].desc}
            </p>

            <div>
              <h5 className="font-semibold text-sm md:text-base mb-1">
                Tools I used:
              </h5>
              <ul className="flex flex-wrap gap-4 text-xs md:text-base">
                {projectData[selected].skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>

            <div className="flex gap-6 items-center mt-2">
              <a
                href={`https://${projectData[selected].code}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="rounded-full p-3 bg-[#666] border border-white hover:scale-105 transition">
                  <img
                    src={code}
                    alt="code"
                    className="w-5 h-5 object-contain"
                  />
                </button>
              </a>

              <a
                href={`https://${projectData[selected].url}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="gradient_color rounded-full py-2 px-6 hover:scale-105 transition">
                  <span className="text-sm md:text-base text-white font-semibold uppercase">
                    View Live
                  </span>
                </button>
              </a>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            key={`image-${selected}`}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={isMobile ? {} : { scale: 1.05 }}
            transition={transition}
            className="relative flex flex-1 justify-center items-center pointer-events-none"
          >
            <img
              src={projectData[selected].image}
              alt="project"
              className="w-[240px] h-[180px] md:w-[440px] md:h-[360px] object-contain pointer-events-none"
            />
          </motion.div>
        </div>

        {/* DESKTOP RIGHT ARROW */}
        <button
          className="gradient_color hidden md:flex w-10 h-10 rounded-full items-center justify-center z-20 active:scale-95"
          onClick={next}
        >
          <img src={arrowR} alt="next" />
        </button>
      </div>

      {/* -------------------- MOBILE CONTROLS -------------------- */}
      <div className="flex md:hidden justify-center gap-10 mt-6 z-20">
        <button
          className="gradient_color w-12 h-12 rounded-full flex items-center justify-center active:scale-95 touch-manipulation"
          onClick={prev}
        >
          <img src={arrowL} alt="prev" />
        </button>

        <button
          className="gradient_color w-12 h-12 rounded-full flex items-center justify-center active:scale-95 touch-manipulation"
          onClick={next}
        >
          <img src={arrowR} alt="next" />
        </button>
      </div>

      {/* -------------------- DOTS -------------------- */}
      <div className="hidden md:flex gap-6 mt-6">
        {projectData.map((_, index) => (
          <button
            key={index}
            onClick={() => setSelected(index)}
            className={`${
              selected === index
                ? "gradient_color"
                : "border-2 border-white"
            } w-4 h-4 rounded-full hover:scale-110 transition`}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectSlide;
