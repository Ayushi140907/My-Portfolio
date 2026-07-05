import { Html, useProgress } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

// ---------------- Canvas Loader ----------------

export default function CanvasLoader() {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="flex flex-col items-center justify-center">
        <div className="relative w-24 h-24">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="3"
            />

            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#ec4899"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: progress / 100 }}
            />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-semibold">
              {Math.floor(progress)}%
            </span>
          </div>
        </div>

        <p className="mt-5 text-white/40 uppercase tracking-[4px]">
          Loading Portfolio...
        </p>
      </div>
    </Html>
  );
}

// ---------------- Page Loader ----------------

export function PageLoader() {
  const { progress } = useProgress();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        setShow(false);
      }, 700);

      return () => clearTimeout(timer);
    }
  }, [progress]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#030412]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Pink Glow */}
          <div className="absolute w-[600px] h-[600px] rounded-full bg-pink-500/10 blur-[120px]" />

          <div className="relative text-center">

            {/* Name */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-5xl md:text-7xl font-bold text-white"
            >
              AYUSHI{" "}
              <span className="text-pink-400">
                KUMARI
              </span>
            </motion.h1>

            {/* Subtitle */}

            <p className="mt-3 tracking-[8px] uppercase text-white/40 text-sm">
              Software Developer • Full Stack Developer
            </p>

            {/* Progress */}

            <div className="mt-16 w-72">

              <div className="h-[3px] bg-white/10 rounded-full overflow-hidden">

                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4 }}
                  className="h-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500"
                />

              </div>

              <div className="flex justify-between mt-3">

                <span className="text-white/30 text-xs uppercase tracking-[3px]">
                  Initializing Portfolio
                </span>

                <span className="text-pink-400 text-xs font-mono">
                  {Math.floor(progress)
                    .toString()
                    .padStart(3, "0")}
                  %
                </span>

              </div>

            </div>

            {/* Bottom */}

            <div className="mt-14 text-white/20 text-xs tracking-[5px] uppercase">
              React • TypeScript • JavaScript • Tailwind CSS
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}