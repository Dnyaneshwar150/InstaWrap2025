"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function Home() {
  const [username, setUsername] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      router.push(`/wrap/${username.trim()}`);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-[#F9FAFB]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-lg w-full"
      >
        <span className="text-6xl mb-6 block animate-bounce">🎁</span>
        <h1 className="text-5xl font-serif font-bold text-gray-900 mb-4 tracking-tight">
          InstaWrap <span className="text-purple-600">2025</span>
        </h1>
        <p className="text-gray-500 mb-10 text-lg">
          Discover your Instagram year in a story.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Instagram Username (e.g. zuck)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-4 rounded-xl border-2 border-gray-200 text-lg focus:border-purple-500 focus:outline-none transition-colors text-center text-gray-800 bg-white"
          />
          <button
            type="submit"
            disabled={!username}
            className="w-full bg-black text-white p-4 rounded-xl text-lg font-bold hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Unwrap 2025
          </button>
        </form>

        <p className="mt-8 text-xs text-gray-400">
          Not affiliated with Instagram. Uses public data only.
        </p>
      </motion.div>
    </main>
  );
}
