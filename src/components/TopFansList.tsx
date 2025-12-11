"use client";

import SlideLayout from "./SlideLayout";
import { WrapData } from "@/types";
import { motion } from "framer-motion";

export default function TopFansList({ data, onNext }: { data: WrapData; onNext: () => void }) {
  return (
    <SlideLayout onNext={onNext}>
      <h2 className="text-4xl font-serif text-gray-900 mb-8 text-center">Your Loyal Squad 💛</h2>
      <div className="w-full space-y-4">
        {data.topFans.slice(0, 5).map((fan, index) => (
          <motion.div
            key={fan}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            className="flex items-center bg-white p-4 rounded-2xl shadow-sm"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-200 to-orange-200 flex items-center justify-center text-orange-600 font-bold text-lg mr-4 border-2 border-white shadow-sm">
                {fan.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-bold text-gray-800">@{fan}</p>
              <p className="text-xs text-gray-400">
                {index === 0 ? "Your #1 Hype Person" : "Always showing love"}
              </p>
            </div>
            {index === 0 && <span className="ml-auto text-2xl">👑</span>}
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  );
}
