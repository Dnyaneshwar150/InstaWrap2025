"use client";

import SlideLayout from "./SlideLayout";
import { motion } from "framer-motion";

export default function IntroSlide({ onNext }: { onNext: () => void }) {
  return (
    <SlideLayout onNext={onNext} className="text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <span className="text-6xl mb-4 block">📸</span>
        <h1 className="text-7xl font-serif font-bold text-gray-900 mb-6 tracking-tighter">
          2025
        </h1>
        <p className="text-xl text-gray-600 font-light font-serif italic">
          “The year you wrote history.”
        </p>
      </motion.div>
    </SlideLayout>
  );
}
