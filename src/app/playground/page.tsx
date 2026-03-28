"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { evaluate, bestMission } from "@/lib/nlp";
import { NLPResult, RecipeCategory } from "@/types";
import mealMissions from "@/data/mealMissions.json";

const categories = mealMissions as RecipeCategory[];

export default function PlaygroundPage() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [debugMode, setDebugMode] = useState(false);
  const [minScore, setMinScore] = useState(0.5);
  const [minMargin, setMinMargin] = useState(0.15);
  const [results, setResults] = useState<{
    normalized: string;
    top: NLPResult | null;
    all: NLPResult[];
  } | null>(null);

  const handleRun = () => {
    if (!input.trim()) return;
    if (debugMode) {
      const { normalized, results: all } = evaluate(input);
      const top =
        all.length > 0 && all[0].score >= minScore
          ? all.length === 1 ||
            all[0].score - all[1].score >= minMargin
            ? all[0]
            : null
          : null;
      setResults({ normalized, top, all });
    } else {
      const result = bestMission(input, minScore, minMargin);
      setResults(result);
    }
  };

  const handleGoToMission = (missionName: string) => {
    const cat = categories.find(
      (c) => c.title.toLowerCase() === missionName.toLowerCase()
    );
    if (cat) {
      router.push(`/category/${cat.id}`);
    }
  };

  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">AI Search</h1>

      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-600">Debug mode</span>
        <button
          onClick={() => setDebugMode(!debugMode)}
          className={`w-10 h-6 rounded-full transition-colors relative ${
            debugMode ? "bg-[#008c5a]" : "bg-gray-300"
          }`}
        >
          <span
            className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
              debugMode ? "left-[18px]" : "left-0.5"
            }`}
          />
        </button>
      </div>

      <input
        type="text"
        placeholder="Try: pasta, cheap healthy dinner, spicy thai…"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleRun()}
        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#008c5a] focus:ring-1 focus:ring-[#008c5a] mb-3"
      />

      <button
        onClick={handleRun}
        disabled={!input.trim()}
        className="w-full bg-[#008c5a] text-white py-3 rounded-full font-semibold hover:bg-[#007a4e] transition-colors disabled:opacity-40 disabled:cursor-not-allowed mb-4"
      >
        Run
      </button>

      {debugMode && (
        <div className="space-y-3 mb-4">
          <div>
            <label className="text-xs text-gray-500 block mb-1">
              Min score: {minScore.toFixed(2)}
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={minScore}
              onChange={(e) => setMinScore(Number(e.target.value))}
              className="w-full accent-[#008c5a]"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">
              Min margin: {minMargin.toFixed(2)}
            </label>
            <input
              type="range"
              min="0"
              max="0.5"
              step="0.01"
              value={minMargin}
              onChange={(e) => setMinMargin(Number(e.target.value))}
              className="w-full accent-[#008c5a]"
            />
          </div>
        </div>
      )}

      {results && (
        <div className="space-y-4">
          {debugMode && (
            <div className="p-3 bg-gray-50 rounded-xl text-xs">
              <div className="text-gray-500 mb-1">
                Normalized: <span className="font-mono">{results.normalized}</span>
              </div>
            </div>
          )}

          {results.top ? (
            <button
              onClick={() => handleGoToMission(results.top!.mission)}
              className="w-full p-4 bg-green-50 border border-green-200 rounded-xl text-left hover:bg-green-100 transition-colors"
            >
              <div className="text-green-700 font-semibold">
                {results.top.mission}
              </div>
              <div className="text-green-600 text-xs mt-0.5">
                Confidence: {(results.top.score * 100).toFixed(0)}%
              </div>
              <div className="text-green-500 text-xs mt-1">
                Tap to see recipes →
              </div>
            </button>
          ) : results.all.length > 0 ? (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <div className="text-amber-700 font-medium text-sm">
                Results are ambiguous
              </div>
              <div className="text-amber-600 text-xs mt-0.5">
                Try being more specific
              </div>
            </div>
          ) : (
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
              <div className="text-gray-500 text-sm">
                No matching missions found
              </div>
            </div>
          )}

          {debugMode && results.all.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                All Scores
              </h3>
              <div className="space-y-1">
                {results.all.slice(0, 10).map((r, i) => (
                  <div
                    key={r.mission}
                    className="flex items-center justify-between text-xs p-2 rounded-lg bg-gray-50"
                  >
                    <span
                      className={
                        i === 0 && results.top
                          ? "text-green-700 font-medium"
                          : "text-gray-700"
                      }
                    >
                      {r.mission}
                    </span>
                    <span className="font-mono text-gray-500">
                      {r.score.toFixed(3)}
                    </span>
                  </div>
                ))}
              </div>
              {results.all.length > 1 && (
                <div className="mt-2 text-xs text-gray-400">
                  Margin (1st - 2nd):{" "}
                  {(results.all[0].score - results.all[1].score).toFixed(3)}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
