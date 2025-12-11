"use client";

import SlideLayout from "./SlideLayout";
import { WrapData } from "@/types";
import { motion } from "framer-motion";

export default function IdentityCard({ data, onNext }: { data: WrapData; onNext: () => void }) {
  return (
    <SlideLayout onNext={onNext}>
      <motion.div
        className="bg-white p-8 rounded-3xl shadow-xl w-full text-center relative overflow-hidden"
        initial={{ rotate: -5, y: 100 }}
        animate={{ rotate: 0, y: 0 }}
      >
         {/* Confetti Effect (Simplified circles) */}
        {[...Array(10)].map((_, i) => (
            <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-blue-300"
                initial={{ x: Math.random() * 300, y: -20 }}
                animate={{ y: 400, x: Math.random() * 300 + (Math.random() > 0.5 ? 50 : -50) }}
                transition={{ duration: 2, repeat: Infinity, delay: Math.random() }}
                style={{ left: 0, top: 0, backgroundColor: ["#fdba74", "#fca5a5", "#86efac", "#93c5fd"][i % 4] }}
            />
        ))}

        <div className="relative z-10">
            <img
            src={data.profilePic}
            alt={data.username}
            className="w-32 h-32 rounded-full mx-auto border-4 border-purple-100 mb-6 shadow-sm"
            />
            <h2 className="text-3xl font-bold text-gray-800 mb-1">@{data.username}</h2>
            <p className="text-purple-500 font-medium mb-8 text-sm uppercase tracking-widest">{data.tagline}</p>

            <div className="grid grid-cols-2 gap-4 text-left">
            <div className="bg-gray-50 p-4 rounded-2xl">
                <p className="text-gray-400 text-xs font-bold uppercase">Posts</p>
                <p className="text-2xl font-serif text-gray-900">{data.totalPosts}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-2xl">
                <p className="text-gray-400 text-xs font-bold uppercase">Engagement</p>
                <p className="text-2xl font-serif text-gray-900">{data.engScore.toFixed(0)}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-2xl">
                <p className="text-gray-400 text-xs font-bold uppercase">Likes</p>
                <p className="text-2xl font-serif text-gray-900">{data.totalLikes}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-2xl">
                <p className="text-gray-400 text-xs font-bold uppercase">Comments</p>
                <p className="text-2xl font-serif text-gray-900">{data.totalComments}</p>
            </div>
            </div>
        </div>
      </motion.div>
    </SlideLayout>
  );
}
