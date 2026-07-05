import { useState, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";

const EMAIL = "pihu.work4@gmail.com";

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

      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    });
  }, []);

  return (
    <motion.button
      onClick={copyToClipboard}
      role="button"
      aria-label={
        copied
          ? "Email copied successfully"
          : "Copy email address"
      }
      aria-pressed={copied}
      className="relative w-[13rem] overflow-hidden rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 px-2 py-4 text-sm font-medium text-white shadow-lg shadow-pink-500/30 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-500"
      whileHover={{
        y: -5,
        scale: 1.04,
      }}
      whileTap={{
        scale: 0.95,
      }}
      transition={SPRING}
    >
      <AnimatePresence mode="wait">

        {copied ? (

          <motion.div
            key="copied"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex items-center justify-center gap-2"
          >
            <img
              src="assets/copy-done.svg"
              className="w-5"
              alt=""
            />

            <span>Email Copied 💖</span>

          </motion.div>

        ) : (

          <motion.div
            key="copy"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-center justify-center gap-2"
          >
            <img
              src="assets/copy.svg"
              className="w-5"
              alt=""
            />

            <span>Copy Email</span>

          </motion.div>

        )}

      </AnimatePresence>
    </motion.button>
  );
};

export default CopyEmailButton;