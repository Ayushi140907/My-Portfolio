import React from "react";
import { FlipWords } from "./FlipWords";
import { motion } from "motion/react";

const HeroText = () => {
  const words = [
    "Android Apps",
    "Spring Boot APIs",
    "Full Stack Solutions",
  ];

  const variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="z-10 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text">

      {/* Desktop */}

      <div className="hidden md:flex flex-col c-space">

        <motion.h1
          className="text-4xl mid:text-5xl font-medium"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          Hi, I'm <span className="text-cyan-400">Harsh Raj</span>
        </motion.h1>

        <div className="flex flex-col items-start">

          <motion.p
            className="text-5xl mid:text-6xl font-medium text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.2 }}
          >
            Software Engineer
            <br />
            Android Developer &
            <br />
            Spring Boot Enthusiast
          </motion.p>

          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.5 }}
          >
            <FlipWords
              words={words}
              className="font-black text-white text-7xl mid:text-8xl"
            />
          </motion.div>

          <motion.p
            className="text-3xl mid:text-4xl font-medium text-neutral-300 mt-3"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.8 }}
          >
            Building Real-World Software That Solves Real Problems
          </motion.p>

          {/* Buttons */}

          <motion.div
            className="flex gap-4 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <a
              href="/resume.pdf"
              download
              className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 text-white font-semibold"
            >
              📄 Download Resume
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-xl border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white transition-all duration-300 font-semibold"
            >
              📩 Contact Me
            </a>
          </motion.div>

        </div>
      </div>

      {/* Mobile */}

      <div className="flex flex-col space-y-4 md:hidden">

        <motion.p
          className="text-4xl sm:text-5xl font-medium"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          Hi, I'm <span className="text-cyan-400">Harsh Raj</span>
        </motion.p>

        <motion.p
          className="text-3xl font-medium text-neutral-300"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.2 }}
        >
          Software Engineer
        </motion.p>

        <motion.p
          className="text-3xl font-medium text-neutral-300"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.4 }}
        >
          Android Developer &
          <br />
          Spring Boot Enthusiast
        </motion.p>

        <motion.div
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.6 }}
        >
          <FlipWords
            words={words}
            className="font-bold text-white text-5xl sm:text-6xl"
          />
        </motion.div>

        <motion.p
          className="text-xl text-neutral-400 mt-2"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.8 }}
        >
          Building Real-World Software That Solves Real Problems
        </motion.p>

        {/* Mobile Buttons */}

        <motion.div
          className="flex flex-col gap-3 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <a
            href="/resume.pdf"
            download
            className="text-center px-6 py-3 rounded-xl bg-cyan-500 text-white font-semibold"
          >
            📄 Download Resume
          </a>

          <a
            href="#contact"
            className="text-center px-6 py-3 rounded-xl border border-cyan-500 text-cyan-400 font-semibold"
          >
            📩 Contact Me
          </a>
        </motion.div>

      </div>

    </div>
  );
};

export default HeroText;