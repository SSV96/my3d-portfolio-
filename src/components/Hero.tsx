import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { styles } from "../styles";

const ComputersCanvas = dynamic(
  () => import("./canvas").then((module) => module.ComputersCanvas),
  { ssr: false },
);
const Hero = () => {
  return (
    <section className="relative w-full h-[100svh] min-h-[560px] sm:min-h-[620px] mx-auto overflow-hidden">
      <div
        className={`absolute inset-0 top-[88px] sm:top-[120px] z-10 max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-3 sm:gap-5 pointer-events-none`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915eff]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText}`}>
            Hi, I'm <span className="text-[#915EFF]">Sathya Vandavasi</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100 `}>
            I am Sathya Vandavasi, a passionate software developer with
            <br className="sm:block hidden" />
            &nbsp; 3+ years in building WebApps
          </p>
        </div>
      </div>
      <ComputersCanvas />
      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl  border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
