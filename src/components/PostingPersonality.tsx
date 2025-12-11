"use client";

import SlideLayout from "./SlideLayout";
import { WrapData } from "@/types";
import { motion } from "framer-motion";

export default function PostingPersonality({ data, onNext }: { data: WrapData; onNext: () => void }) {
  const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  
  return (
    <SlideLayout onNext={onNext}>
      <motion.div 
        className="text-center mb-10"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <div className="text-6xl mb-4">
             {data.postingPersonality.includes("Moon") ? "🌙" : "🌞"}
        </div>
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">
            {data.postingPersonality}
        </h2>
        <p className="text-gray-500 italic">"{data.compliment}"</p>
      </motion.div>

      <div className="grid grid-cols-7 gap-2 w-full max-w-sm">
        {weekdays.map((day) => {
            const isFav = day === data.favoriteDay;
            return (
                <div key={day} className="flex flex-col items-center">
                    <motion.div 
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-2
                            ${isFav ? "bg-purple-500 text-white shadow-lg" : "bg-gray-100 text-gray-400"}
                        `}
                        animate={isFav ? { scale: [1, 1.2, 1] } : {}}
                        transition={{ repeat: Infinity, duration: 2 }}
                    >
                        {day.charAt(0)}
                    </motion.div>
                    {isFav && <span className="text-[10px] text-purple-600 font-bold">BEST</span>}
                </div>
            )
        })}
      </div>
    </SlideLayout>
  );
}
