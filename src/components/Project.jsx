import { motion } from "framer-motion";

const CARD_SPRING = {
  type: "spring",
  stiffness: 300,
  damping: 22,
  mass: 0.8,
};

const BTN_SPRING = {
  type: "spring",
  stiffness: 420,
  damping: 20,
};

const Project = ({
  title,
  description,
  href,
}) => {

  const handleView = () => {
    if (href) {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.article
      className="w-full rounded-2xl border border-pink-500/20 bg-white/[0.03] p-8"
      whileHover={{
        y: -6,
        scale: 1.01,
        backgroundColor: "rgba(255,255,255,0.04)",
      }}
      transition={CARD_SPRING}
    >
      {/* Project Title */}

      <h3 className="text-3xl font-bold text-white">
        {title}
      </h3>

      {/* Description */}

      <p className="mt-5 text-neutral-400 leading-8">
        {description}
      </p>

      {/* Button */}

      <motion.button
        onClick={handleView}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={BTN_SPRING}
        disabled={!href}
        className={`mt-8 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
          href
            ? "bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:shadow-lg hover:shadow-pink-500/30 text-white"
            : "bg-neutral-700 text-neutral-400 cursor-not-allowed"
        }`}
      >
        {href ? "View Project →" : "Coming Soon"}
      </motion.button>
    </motion.article>
  );
};

export default Project;