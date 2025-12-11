"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SlideLayoutProps {
  children: ReactNode;
  className?: string;
  onNext?: () => void;
}

export default function SlideLayout({ children, className, onNext }: SlideLayoutProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn(
        "h-screen w-full flex flex-col items-center justify-center p-6 bg-[#F9FAFB] relative overflow-hidden",
        className
      )}
      onClick={onNext}
    >
      <div className="max-w-md w-full h-full flex flex-col items-center justify-center relative z-10">
        {children}
      </div>

      {/* Background Decor (optional) */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-30 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-200 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-100 rounded-full blur-[100px]" />
      </div>

      <div className="absolute bottom-8 text-gray-400 text-sm animate-pulse z-20">
        Tap to continue
      </div>
    </motion.div>
  );
}
