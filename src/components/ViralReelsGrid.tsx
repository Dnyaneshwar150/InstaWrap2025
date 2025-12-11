"use client";

import SlideLayout from "./SlideLayout";
import { WrapData } from "@/types";
import { motion } from "framer-motion";

export default function ViralReelsGrid({ data, onNext }: { data: WrapData; onNext: () => void }) {
  return (
    <SlideLayout onNext={onNext}>
      <h2 className="text-4xl font-serif text-gray-900 mb-8 text-center">Viral Moments 🚀</h2>
      <div className="grid grid-cols-2 gap-4 w-full h-[60vh] overflow-y-auto content-start p-1">
        {data.topReels.map((reel, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className={`relative rounded-2xl overflow-hidden shadow-md bg-white ${
                index % 3 === 0 ? "row-span-2 h-64" : "h-32"
            }`}
          >
            {/* Thumbnail */}
            <img src={reel.thumbnail} alt="Reel" className="w-full h-full object-cover" />
            
            {/* Overlay stats */}
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-3 text-white">
                <p className="text-xs font-bold">{reel.views > 1000 ? (reel.views/1000).toFixed(1) + 'k' : reel.views} views</p>
            </div>

            {/* Viral Badge */}
            <div className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                {reel.viralScore.toFixed(0)} V-Score
            </div>
          </motion.div>
        ))}
        {data.topReels.length === 0 && (
             <div className="col-span-2 text-center text-gray-400 py-10">No viral reels found :(</div>
        )}
      </div>
    </SlideLayout>
  );
}
