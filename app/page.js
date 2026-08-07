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

  {/* Center Hero Glow */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[160px] animate-pulse"></div>

  {/* Left Glow */}
  <div className="absolute top-32 left-[-120px] h-[350px] w-[350px] rounded-full bg-blue-500/15 blur-[140px]"></div>

  {/* Right Glow */}
  <div className="absolute top-40 right-[-100px] h-[320px] w-[320px] rounded-full bg-pink-500/15 blur-[140px]"></div>

  {/* Bottom Glow */}
  <div className="absolute bottom-[-120px] left-1/2 -translate-x-1/2 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[170px]"></div>

</div>

      <div className="relative z-10 flex flex-col items-center p-10">

        {/* Hero */}

<motion.div
  initial={{ opacity: 0, y: -40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 1,
    ease: "easeOut",
  }}
  className="text-center mb-12"
>

  <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500/40 bg-purple-500/10 text-sm text-purple-300 mb-6">
    ✨ AI Powered
    <span className="text-purple-500">•</span>
    Interactive
    <span className="text-purple-500">•</span>
    Personalized
  </div>

  <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95]">

    <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
      Plan Smarter.
    </span>

    <br />

    <span className="text-white">
      Achieve Faster.
    </span>

  </h1>

  <p className="mt-8 max-w-3xl mx-auto text-lg md:text-xl text-gray-400 leading-relaxed">

    Generate AI-powered strategic roadmaps for careers,
    competitive exams, startups, finance, travel,
    fitness and much more.

  </p>

  <div className="flex flex-wrap justify-center gap-3 mt-8">

    {[
      
    ].map((tag) => (

      <span
        key={tag}
        className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm"
      >
        {tag}
      </span>

    ))}

  </div>

</motion.div>
        {/* Trending Topics */}
        <div className="flex gap-3 mb-6 flex-wrap justify-center">
          {["🧠 Become AI Engineer",
"📈 Learn Quant Finance",
"🏛 Crack UPSC",
"🚀 Launch Startup",
"🌍 Japan in 10 Days",
"📚 Learn Machine Learning"].map((item, i) => (
            <button
              key={i}
              onClick={() => setGoal(item)}
              className="px-5 py-3 rounded-full bg-white/5 border border-white/10 text-sm hover:border-purple-500 hover:bg-purple-500/10 hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Input Card */}
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-10 rounded-3xl w-full max-w-2xl shadow-2xl">

          <input
            className="w-full bg-black px-5 py-4 rounded-xl text-lg mb-4 border border-gray-700 focus:border-purple-500 outline-none"
            placeholder="Enter your goal..."
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />

          <input
            className="w-full bg-black px-5 py-4 rounded-xl text-lgmb-4 border border-gray-700 focus:border-purple-500 outline-none"
            placeholder="Duration (e.g. 6 months)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />

         <button
  onClick={generateRoadmap}
  disabled={loading}
  className="w-full py-4 rounded-2xl font-semibold text-lg bg-gradient-to-r from-purple-600 via-fuchsia-600 to-blue-600 hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-xl hover:shadow-purple-500/40 disabled:opacity-70"
>
  {loading ? (
    <div className="flex items-center justify-center gap-3">
      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
      <span>🧠 Building your roadmap...</span>
    </div>
  ) : (
    "Generate Strategic Roadmap"
  )}
</button>
        </div>
          {/* Features */}

<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="grid md:grid-cols-3 gap-6 mt-16 w-full max-w-6xl"
>

  {[
    {
      icon: "⚡",
      title: "AI Powered",
      desc: "Generate strategic learning and career roadmaps within seconds."
    },
    {
      icon: "🗺",
      title: "Interactive Visualization",
      desc: "Visual flowcharts help you understand every milestone clearly."
    },
    {
      icon: "📈",
      title: "Track Progress",
      desc: "Structured milestones make it easy to follow and accomplish goals."
    }

  ].map((feature) => (

    <motion.div
      whileHover={{
        y: -8,
        scale: 1.03
      }}
      key={feature.title}
      className="rounded-3xl bg-white/5 border border-white/10 p-8 backdrop-blur-xl shadow-xl"
    >

      <div className="text-5xl mb-4">

        {feature.icon}

      </div>

      <h3 className="text-2xl font-bold mb-3">

        {feature.title}

      </h3>

      <p className="text-gray-400">

        {feature.desc}

      </p>

    </motion.div>

  ))}

</motion.div>
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  className="mt-24 text-center"
>

  <h2 className="text-4xl font-bold mb-12">

    How It Works

  </h2>

  <div className="grid md:grid-cols-3 gap-10">

    {[
      {
        step: "1",
        title: "Describe Your Goal",
        text: "Tell the AI what you want to achieve."
      },
      {
        step: "2",
        title: "AI Builds Strategy",
        text: "Our AI generates phases, milestones and resources."
      },
      {
        step: "3",
        title: "Execute",
        text: "Follow your roadmap and track your progress."
      }

    ].map((item) => (

      <div
        key={item.step}
        className="bg-white/5 rounded-3xl p-8 border border-white/10"
      >

        <div className="text-5xl font-black text-purple-400 mb-6">

          {item.step}

        </div>

        <h3 className="text-2xl font-semibold mb-3">

          {item.title}

        </h3>

        <p className="text-gray-400">

          {item.text}

        </p>

      </div>

    ))}

  </div>

</motion.div>
        {/* Output Section */}
        {!result && !loading && (
  <div className="mt-12 text-center text-gray-500">
    <p>Your personalized roadmap will appear here.</p>
  </div>
)}
        {result && (
          <div className="mt-12 w-full max-w-5xl">
<div className="flex justify-end gap-3 mb-6">
  <button
    onClick={() =>
      navigator.clipboard.writeText(JSON.stringify(result, null, 2))
    }
    className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition"
  >
    📋 Copy Roadmap
  </button>
</div>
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
                    <li key={i} className="bg-black px-5 py-4 rounded border border-gray-700">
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
      <footer className="mt-24 border-t border-white/10 pt-10 pb-8 w-full">

  <div className="text-center">

    <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
      Roadmap AI
    </h2>

    <p className="text-gray-500 mt-3">
      Build smarter. Learn faster. Achieve more.
    </p>

    <div className="flex justify-center gap-6 mt-6 text-sm text-gray-500 flex-wrap">
      <span>Next.js</span>
      <span>React Flow</span>
      <span>Groq AI</span>
      <span>Tailwind CSS</span>
    </div>

    <div className="flex justify-center gap-8 mt-8 text-sm text-gray-400">

      <a
        href="https://github.com/Coderfucius"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-purple-400 transition"
      >
        GitHub ↗
      </a>

      <a
        href="https://linkedin.com/in/aaradhya-verma-1o8"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-blue-400 transition"
      >
        LinkedIn ↗
      </a>

    </div>

    <p className="text-gray-600 text-xs mt-8">
      Built by <span className="text-purple-400 font-medium">Aaradhya Verma</span> • © 2026 Roadmap AI
    </p>

  </div>

</footer>
    </main>
  );
}