import { motion } from "motion/react";

function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-matte"
      exit={{ opacity: 0 }}
    >
      <h1 className="gold-text font-display text-3xl tracking-widest">FITTRACK PRO</h1>
      <motion.div
        className="h-0.5 w-48 origin-left bg-gold"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4 }}
      />
    </motion.div>
  );
}

export default Loader;
