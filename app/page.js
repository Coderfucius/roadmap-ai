"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import ReactFlow, { Background, Controls } from "reactflow";
import "reactflow/dist/style.css";

export default function Home() {
  const [goal, setGoal] = useState("");
  const [duration, setDuration] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function generateRoadmap() {
    if (!goal || !duration) return;

    setLoading(true);
    setResult(null);

    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ goal, duration }),
    });

    const data = await res.json();

    try {
      const cleaned = data.roadmap
        ?.replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      const parsed = JSON.parse(cleaned);
      setResult(parsed);
    } catch {
      setResult(null);
    }

    setLoading(false);
  }

  // Generate Flow Nodes
  const nodes = useMemo(() => {
    if (!result?.flowchart) return [];
    return result.flowchart.map((phase, index) => ({
      id: String(index),
      data: { label: phase.phase },
      position: { x: index * 250, y: 100 },
      style: {
        background: "#111",
        color: "#fff",
        border: "1px solid #7c3aed",
        padding: 10,
        borderRadius: 8,
      },
    }));
  }, [result]);

  const edges = useMemo(() => {
    if (!result?.flowchart) return [];
    return result.flowchart.slice(1).map((_, index) => ({
      id: `e${index}-${index + 1}`,
      source: String(index),
      target: String(index + 1),
      animated: true,
    }));
  }, [result]);

  return (
    <main className="min-h-screen relative overflow-hidden bg-black text-white">

      {/* Floating Glow Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-20 animate-pulse top-10 left-10"></div>
        <div className="absolute w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20 animate-pulse bottom-10 right-10"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center p-10">

        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text mb-4"
        >
          Roadmap AI
        </motion.h1>

        <p className="text-gray-400 mb-8 text-center max-w-xl">
          AI-powered strategic roadmap generator with visual flow architecture.
        </p>

        {/* Trending Topics */}
        <div className="flex gap-3 mb-6 flex-wrap justify-center">
          {["Become Data Scientist", "Crack UPSC", "Start Startup", "Japan 10 Day Trip"].map((item, i) => (
            <button
              key={i}
              onClick={() => setGoal(item)}
              className="px-4 py-2 bg-gray-900 border border-gray-700 rounded-full text-sm hover:border-purple-500 transition"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Input Card */}
        <div className="bg-gray-900/70 backdrop-blur-lg border border-gray-800 p-8 rounded-2xl w-full max-w-xl shadow-xl">

          <input
            className="w-full bg-black p-3 rounded mb-4 border border-gray-700 focus:border-purple-500 outline-none"
            placeholder="Enter your goal..."
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />

          <input
            className="w-full bg-black p-3 rounded mb-4 border border-gray-700 focus:border-purple-500 outline-none"
            placeholder="Duration (e.g. 6 months)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />

          <button
            onClick={generateRoadmap}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 py-3 rounded-lg font-semibold hover:opacity-90 transition"
          >
            {loading ? "Generating..." : "Generate Strategic Roadmap"}
          </button>
        </div>

        {/* Output Section */}
        {result && (
          <div className="mt-12 w-full max-w-5xl">

            {/* Overview */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-8"
            >
              <h2 className="text-3xl font-bold mb-2">{result.goal}</h2>
              <p className="text-gray-400">{result.overview}</p>
            </motion.div>

            {/* Flowchart */}
            <div className="h-[400px] bg-gray-900 rounded-xl mb-12">
              <ReactFlow nodes={nodes} edges={edges} fitView>
                <Background />
                <Controls />
              </ReactFlow>
            </div>

            {/* Animated Timeline Cards */}
            {result.flowchart?.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-900 border border-gray-800 p-6 rounded-xl mb-6"
              >
                <h3 className="text-xl font-semibold text-purple-400">
                  {phase.phase}
                </h3>
                <p className="text-gray-400 mb-2">{phase.objective}</p>
                <p className="text-sm text-gray-500 mb-4">
                  Duration: {phase.duration}
                </p>

                <ul className="space-y-2">
                  {phase.steps?.map((step, i) => (
                    <li key={i} className="bg-black p-3 rounded border border-gray-700">
                      <strong>{step.step}</strong>
                      <p className="text-sm text-gray-400">{step.why}</p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* Milestones */}
            <h3 className="text-2xl font-bold mb-3">Milestones</h3>
            <ul className="space-y-2">
              {result.milestones?.map((m, i) => (
                <li key={i} className="bg-gray-900 p-4 rounded border border-gray-800">
                  <strong>{m.title}</strong>
                  <p className="text-gray-400 text-sm">{m.impact}</p>
                </li>
              ))}
            </ul>

          </div>
        )}

      </div>
    </main>
  );
}