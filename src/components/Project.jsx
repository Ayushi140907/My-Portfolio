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
  subDescription,
  href,
  tags,
}) => {
  const handleView = () => {
    if (href) {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.article
      className="w-full rounded-xl border border-white/10 bg-white/[0.02] p-8"
      whileHover={{
        y: -5,
        backgroundColor: "rgba(255,255,255,0.03)",
      }}
      transition={CARD_SPRING}
    >
      <h3 className="text-3xl font-bold text-white">{title}</h3>

      <p className="mt-4 text-neutral-400">
        {description}
      </p>

      <ul className="mt-5 space-y-2">
        {subDescription.map((item, index) => (
          <li
            key={index}
            className="text-neutral-500 text-sm"
          >
            • {item}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3 mt-6">
        {tags.map((tag) => (
          <span
            key={tag.id}
            className="px-3 py-1 rounded-full border border-cyan-500/40 text-cyan-400 text-sm"
          >
            {tag.name}
          </span>
        ))}
      </div>

      <motion.button
        onClick={handleView}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={BTN_SPRING}
        className="mt-8 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white font-semibold"
      >
        View on GitHub →
      </motion.button>
    </motion.article>
  );
};

export default Project;