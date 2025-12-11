"use client";

import SlideLayout from "./SlideLayout";
import { WrapData } from "@/types";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip);

export default function EngagementChart({ data, onNext }: { data: WrapData; onNext: () => void }) {
  const chartData = {
    labels: data.monthlyStats.map((s) => s.month),
    datasets: [
      {
        label: "Engagement",
        data: data.monthlyStats.map((s) => s.engagement),
        backgroundColor: data.monthlyStats.map((_, i) =>
          i % 2 === 0 ? "rgba(167, 139, 250, 0.6)" : "rgba(244, 114, 182, 0.6)"
        ),
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      x: { grid: { display: false }, border: { display: false } },
      y: { grid: { display: false }, border: { display: false }, ticks: { display: false } }, // Minimal look
    },
    animation: {
        duration: 2000,
        easing: "easeOutQuart" as const, // Force casting if needed or standard string
    }
  };

  const bestMonth = data.monthlyStats.reduce((a, b) => a.engagement > b.engagement ? a : b, { month: "-", engagement: 0 });

  return (
    <SlideLayout onNext={onNext}>
      <div className="w-full text-center mb-8">
        <h2 className="text-3xl font-serif text-gray-900 mb-2">Social Pulse</h2>
        <p className="text-gray-500">
            You peaked in <span className="font-bold text-purple-600">{bestMonth.month}</span>.
        </p>
      </div>
      <div className="w-full h-64 bg-white p-4 rounded-3xl shadow-sm">
        <Bar data={chartData} options={options} />
      </div>
    </SlideLayout>
  );
}
