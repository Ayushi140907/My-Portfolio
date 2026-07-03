import { useState, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";

const EMAIL = "hraj85605@gmail.com";

const SPRING = {
  type: "spring",
  stiffness: 400,
  damping: 20,
};

const CopyEmailButton = () => {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  const copyToClipboard = useCallback(() => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    });
  }, []);

  return (
    <motion.button
      onClick={copyToClipboard}
      role="button"
      aria-label={
        copied
          ? "Email address copied!"
          : "Copy email address to clipboard"
      }
      aria-pressed={copied}
      className="relative px-1 py-4 text-sm text-center rounded-full font-extralight bg-primary w-[12rem] cursor-pointer overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-500"
      whileHover={{ y: -6, scale: 1.03 }}
      whileTap={{ scale: 0.96, y: 0 }}
      transition={SPRING}
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.p
            key="copied"
            className="flex items-center justify-center gap-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.12, ease: "easeInOut" }}
          >
            <img
              src="assets/copy-done.svg"
              className="w-5"
              alt=""
              aria-hidden="true"
            />
            Email Copied!
          </motion.p>
        ) : (
          <motion.p
            key="copy"
            className="flex items-center justify-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
          >
            <img
              src="assets/copy.svg"
              className="w-5"
              alt=""
              aria-hidden="true"
            />
            Copy Email Address
          </motion.p>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default CopyEmailButton;