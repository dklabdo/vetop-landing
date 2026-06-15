"use client"
import { useState } from "react";
import Navbar from "../../components/Navbar";

const NAV_LINKS = ["Features", "Changelog", "Docs", "Blog"];

const OS_OPTIONS = [
  {
    id: "mac",
    label: "macOS",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
    ),
    versions: ["Apple Silicon", "Intel"],
    note: "macOS 13 Ventura or later",
    url: "/vetop_0.1.0_aarch64.dmg",
  },
  {
    id: "win",
    label: "Windows",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M3 5.557L10.065 4.5V11.5H3V5.557zM10.935 4.369L21 2.855V11.5H10.935V4.369zM3 12.5H10.065V19.5L3 18.443V12.5zM10.935 12.5H21V21.145L10.935 19.631V12.5z" />
      </svg>
    ),
    versions: ["x64"],
    note: "Windows 10/11 (64-bit)",
    url: "/vetop_0.1.0_x64_en-US.msi",
  },
  
];

function DownloadButton({ label, primary = false }) {
  return (
    <button
      className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
        primary
          ? "bg-teal-400 text-gray-950 hover:bg-teal-300 shadow-lg shadow-teal-500/30"
          : "border border-teal-500/40 text-teal-300 hover:border-teal-400 hover:text-teal-200 hover:bg-teal-500/10"
      }`}
    >
      {label}
    </button>
  );
}

function OSCard({ os, isSelected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-2xl p-6 border transition-all duration-200 ${
        isSelected
          ? "border-teal-400/70 bg-teal-500/10 shadow-lg shadow-teal-500/10"
          : "border-white/10 bg-white/5 hover:border-teal-500/40 hover:bg-white/8"
      }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <span className={isSelected ? "text-black" : "text-black"}>
          {os.icon}
        </span>
        <span
          className={`font-semibold text-lg ${isSelected ? "text-black" : "text-black"}`}
        >
          {os.label}
        </span>
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
        {os.versions.map((v) => (
          <span
            key={v}
            className={`text-xs px-2.5 py-1 rounded-full border ${
              isSelected
                ? "border-gray-300/50 text-gray-500 bg-white"
                : "border-white/10 text-gray-400 bg-white/5"
            }`}
          >
            {v}
          </span>
        ))}
      </div>
      <p className="text-xs text-gray-500">{os.note}</p>
    </button>
  );
}

export default function AntigravityDownload() {
  const [selectedOS, setSelectedOS] = useState("mac");
  const [selectedVersion, setSelectedVersion] = useState(0);

  const current = OS_OPTIONS.find((o) => o.id === selectedOS);

  return (
    <div
      className="min-h-screen  bg-white text-black font-sans"
      style={{ fontFamily: "'Inter', 'Google Sans', system-ui, sans-serif" }}
    >
      {/* Ambient glow background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-teal-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-teal-600/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-cyan-500/8 rounded-full blur-[100px]" />
      </div>

      {/* Navbar */}
      
      <Navbar />
      <br/>
      <br/>
      {/* Hero */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-20 pb-12 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-300 text-xs font-medium mb-7">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
          Public Preview · Free for individuals
        </div>

        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-5 leading-tight">
          Download{" "}
          <span className="text-teal-400 ">
            Vetop pro
          </span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-4 leading-relaxed">
          the ultimate software for veterninary clinincs
        </p>

        <p className="text-gray-600 text-xs">
          Version 1.0.0 · Released June 10, 2026
        </p>
      </div>

      {/* OS Selector */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 pb-8">
        <div className="md:grid md:grid-cols-2 gap-6 mb-8">
          {OS_OPTIONS.map((os) => (
            <OSCard
              key={os.id}
              os={os}
              isSelected={selectedOS === os.id}
              onClick={() => {
                setSelectedOS(os.id);
                setSelectedVersion(0);
              }}
            />
          ))}
        </div>

        {/* Download panel */}
        <div className="rounded-2xl border md:flex justify-between items-center  border-teal-500/20 bg-white/3 backdrop-blur-sm p-8">
            <div>
              <h2 className="text-xl font-semibold mb-1 text-black">
                Vetop pro for {current.label}
              </h2>
              <p className="text-sm text-gray-500 mb-4">{current.note}</p>

              {/* Version tabs */}
            
            </div>

            <div className="flex flex-col gap-3 min-w-max">
              <a href={current.url}  download className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-teal-400 text-white font-semibold text-sm hover:bg-teal-300 transition-all shadow-lg shadow-teal-500/25">
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path
                    fillRule="evenodd"
                    d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                Download
              </a>
            </div>
        </div>
      </div>

      {/* System requirements */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 pb-16">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-4">
          System Requirements
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { label: "OS", value: current.note },
            { label: "RAM", value: "4 GB minimum" },
            { label: "Disk", value: "2 GB free space" },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="rounded-xl border border-white/8 bg-white/3 px-5 py-4"
            >
              <p className="text-sm text-black mb-1">{label}</p>
              <p className="text-xs text-gray-500">{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* What's new strip */}
     {/* <div className="relative z-10 border-t border-white/8">
        <div className="max-w-3xl mx-auto px-6 py-12">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-6">
            What's new in 1.4.2
          </h3>
          <div className="space-y-4">
            {[
              {
                tag: "New",
                text: "Manager view for orchestrating multiple agents in parallel across workspaces",
              },
              {
                tag: "Improved",
                text: "Artifact generation now includes browser recordings for UI verification",
              },
              {
                tag: "Fixed",
                text: "Agent knowledge base correctly persists context across long sessions",
              },
            ].map(({ tag, text }) => (
              <div key={text} className="flex items-start gap-4">
                <span
                  className={`mt-0.5 text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${
                    tag === "New"
                      ? "bg-teal-500/20 text-teal-300 border border-teal-500/30"
                      : tag === "Improved"
                        ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/25"
                        : "bg-white/8 text-gray-400 border border-white/10"
                  }`}
                >
                  {tag}
                </span>
                <p className="text-sm text-gray-400 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-1.5 mt-6 text-sm text-teal-400 hover:text-teal-300 transition-colors"
          >
            Full changelog
            <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
              <path
                fillRule="evenodd"
                d="M4.22 11.78a.75.75 0 010-1.06L9.44 5.5H5.75a.75.75 0 010-1.5h5.5a.75.75 0 01.75.75v5.5a.75.75 0 01-1.5 0V6.56l-5.22 5.22a.75.75 0 01-1.06 0z"
                clipRule="evenodd"
              />
            </svg>
          </a>
        </div>
      </div> */}

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/8 px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-gray-600">
          © 2026 Vetop · All rights reserved
        </p>
        <div className="flex gap-6">
          {["Privacy", "Terms", "Security", "Help"].map((l) => (
            <a
              key={l}
              href="#"
              className="text-xs text-gray-600 hover:text-teal-400 transition-colors"
            >
              {l}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}