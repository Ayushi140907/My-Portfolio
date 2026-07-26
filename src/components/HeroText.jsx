import React from "react";
import { FlipWords } from "./FlipWords";
import { motion } from "motion/react";

const HeroText = () => {
  const words = [
    "React Applications",
    "Modern Websites",
    "Frontend Solutions",
  ];

  const variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="z-10 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text">

      {/* ================= Desktop ================= */}

      <div className="hidden md:flex flex-col c-space">

        <motion.h1
          className="text-4xl mid:text-5xl font-medium"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          Hi, I'm{" "}
          <span className="text-pink-400 font-bold">
            Ayushi Kumari
          </span>
        </motion.h1>

        <div className="flex flex-col items-start">

          <motion.p
            className="text-5xl mid:text-6xl font-medium text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.2 }}
          >
            Software Developer
            <br />
            Full Stack Developer &
            <br />
            React Enthusiast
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
            className="text-3xl mid:text-4xl font-medium text-neutral-300 mt-3 max-w-4xl"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.8 }}
          >
            Turning Ideas into Beautiful, Responsive &
            <br />
            User-Friendly Web Experiences.
          </motion.p>

          {/* Buttons */}

          <motion.div
            className="flex gap-4 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <a
              href="/AyushiResume_1.pdf"
              download
              className="px-6 py-3 rounded-xl bg-pink-500 hover:bg-pink-400 transition-all duration-300 text-white font-semibold shadow-lg shadow-pink-500/30"
            >
              📄 Download Resume
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-xl border border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-white transition-all duration-300 font-semibold"
            >
              💌 Contact Me
            </a>
          </motion.div>

        </div>
      </div>

      {/* ================= Mobile ================= */}

      <div className="flex flex-col space-y-4 md:hidden">

        <motion.p
          className="text-4xl sm:text-5xl font-medium"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          Hi, I'm{" "}
          <span className="text-pink-400 font-bold">
            Ayushi Kumari
          </span>
        </motion.p>

        <motion.p
          className="text-3xl font-medium text-neutral-300"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.2 }}
        >
          Software Developer
        </motion.p>

        <motion.p
          className="text-3xl font-medium text-neutral-300"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.4 }}
        >
          Full Stack Developer
          <br />
          React Enthusiast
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
          Turning Ideas into Beautiful,
          <br />
          Responsive Web Experiences.
        </motion.p>

        {/* Mobile Buttons */}

        <motion.div
          className="flex flex-col gap-3 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <a
            href="/AyushiResume_1.pdf"
            download
            className="text-center px-6 py-3 rounded-xl bg-pink-500 hover:bg-pink-400 text-white font-semibold"
          >
            📄 Download Resume
          </a>

          <a
            href="#contact"
            className="text-center px-6 py-3 rounded-xl border border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-white font-semibold transition-all"
          >
            💌 Contact Me
          </a>
        </motion.div>

      </div>

    </div>
  );
};

export default HeroText;