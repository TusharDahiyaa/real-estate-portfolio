export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const scaleFade = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const staggerChildren = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

export const hoverLift = {
  hover: {
    y: -4,
    boxShadow: "0 12px 30px rgba(16,24,40,0.08)",
    transition: { duration: 0.22, ease: "easeOut" },
  },
};
