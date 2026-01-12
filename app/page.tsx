"use client";

import { useState } from "react";

export default function Home() {
  const [job, setJob] = useState("");
  const [profile, setProfile] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!job || !profile) return alert("Fill both fields");

    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ job, profile }),
      });

      const data = await res.json();
      setResult(data.text);
    } catch {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-6">

        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">AI Proposal Generator</h1>
          <p className="text-sm text-zinc-400">
            Turn job posts into ready-to-send freelance proposals in seconds.
          </p>
        </div>

        {/* Job */}
        <div className="space-y-2">
          <textarea
            className="w-full h-32 bg-zinc-950 border border-zinc-800 rounded-md p-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="Paste job description here..."
            value={job}
            onChange={(e) => setJob(e.target.value)}
          />

          <div className="flex items-start gap-2 text-sm text-zinc-400">
            <span className="mt-0.5">💡</span>
            <span>
              Copy the <span className="text-zinc-300">full job post</span> from
              Upwork, LinkedIn or email for best results.
            </span>
          </div>
        </div>

        {/* Profile */}
        <div className="space-y-2">
          <textarea
            className="w-full h-24 bg-zinc-950 border border-zinc-800 rounded-md p-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="Your profile (stack, experience, focus)..."
            value={profile}
            onChange={(e) => setProfile(e.target.value)}
          />

          <div className="flex items-start gap-2 text-sm text-zinc-400">
            <span className="mt-0.5">✍️</span>
            <span>
              Example:{" "}
              <span className="text-zinc-300">
                Full-stack developer, 4 years experience, React, Node, SaaS
                projects
              </span>
            </span>
          </div>
        </div>

        {/* Button */}
        <button
          onClick={generate}
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition rounded-md py-2 text-sm font-medium"
        >
          {loading ? "Generating..." : "Generate proposal"}
        </button>

        {/* Result */}
        {result && (
          <textarea
            readOnly
            className="w-full h-48 bg-zinc-950 border border-zinc-800 rounded-md p-3 text-sm"
            value={result}
          />
        )}
      </div>
    </main>
  );
}
