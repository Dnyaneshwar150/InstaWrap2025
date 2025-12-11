"use client";

import { useEffect, useState } from "react";
import { WrapData } from "@/types";
import { AnimatePresence } from "framer-motion";
import IntroSlide from "@/components/IntroSlide";
import IdentityCard from "@/components/IdentityCard";
import EngagementChart from "@/components/EngagementChart";
import TopFansList from "@/components/TopFansList";
import ViralReelsGrid from "@/components/ViralReelsGrid";
import PostingPersonality from "@/components/PostingPersonality";
import FinalPoster from "@/components/FinalPoster";
import { Loader2 } from "lucide-react";

export default function WrapStory({ username }: { username: string }) {
  const [data, setData] = useState<WrapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    // Add mock query param if needed for testing (not used here but logic exists in API)
    fetch(`/api/wrap/${username}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load wrap");
        return res.json();
      })
      .then((data) => {
        console.log("Wrap Data:", data);
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Could not generate your wrap. Private profile?");
        setLoading(false);
      });
  }, [username]);

  const nextSlide = () => {
    setSlideIndex((prev) => (prev < 6 ? prev + 1 : prev));
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#F9FAFB] text-gray-400">
        <Loader2 className="w-10 h-10 animate-spin mb-4 text-purple-500" />
        <p className="animate-pulse font-serif">crunching the data...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#F9FAFB] p-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Oops!</h1>
        <p className="text-gray-500 mb-6">{error || "Something went wrong."}</p>
        <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-black text-white rounded-full"
        >
            Try Again
        </button>
      </div>
    );
  }

  const slides = [
    <IntroSlide key="intro" onNext={nextSlide} />,
    <IdentityCard key="identity" data={data} onNext={nextSlide} />,
    <EngagementChart key="chart" data={data} onNext={nextSlide} />,
    <TopFansList key="fans" data={data} onNext={nextSlide} />,
    <ViralReelsGrid key="reels" data={data} onNext={nextSlide} />,
    <PostingPersonality key="personality" data={data} onNext={nextSlide} />,
    <FinalPoster key="poster" data={data} />,
  ];

  return (
    <div className="h-screen w-full bg-[#F9FAFB] overflow-hidden">
        <AnimatePresence mode="wait">
            {slides[slideIndex]}
        </AnimatePresence>
        
        {/* Progress Bar (Optional) */}
        <div className="fixed top-0 left-0 w-full h-1 flex gap-1 px-1 z-50">
            {slides.map((_, i) => (
                <div 
                    key={i} 
                    className={`h-full flex-1 rounded-full transition-colors duration-300 ${i <= slideIndex ? "bg-purple-500" : "bg-gray-200"}`} 
                />
            ))}
        </div>
    </div>
  );
}
