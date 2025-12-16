import { motion } from "framer-motion";

export default function GiftBox({ onReveal }) {
  return (
    <motion.div
      onClick={onReveal}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.9 }}
      animate={{ rotate: [0, -5, 5, -5, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="w-36 h-36 mx-auto bg-gradient-to-br from-red-500 to-red-700 rounded-3xl shadow-2xl flex items-center justify-center cursor-pointer"
    >
      <span className="text-6xl drop-shadow-lg center">🎁</span>
    </motion.div>
  );
}
