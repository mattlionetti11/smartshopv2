import { MealMissionMapping, NLPResult } from "@/types";
import mappingsData from "@/data/mealMissionMappings.json";

const STOP_WORDS = new Set([
  "the", "a", "an", "and", "or", "for", "to", "of", "on", "in",
  "with", "at", "by", "from", "is", "are", "be", "can", "i", "me",
  "my", "our", "we", "you", "your",
]);

function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    Array(n + 1).fill(0)
  );
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] =
        a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

function similarity(a: string, b: string): number {
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  return 1 - levenshtein(a, b) / maxLen;
}

// Build index: phrase → [{mapsTo, weight}]
const mappings = mappingsData as MealMissionMapping[];
const index: Record<string, { mapsTo: string; weight: number }[]> = {};
for (const m of mappings) {
  const key = normalize(m.phrase);
  if (!index[key]) index[key] = [];
  index[key].push({ mapsTo: m.mapsTo, weight: m.weight });
}

export function evaluate(input: string): {
  normalized: string;
  results: NLPResult[];
} {
  const normalized = normalize(input);
  const tokens = normalized.split(" ").filter((t) => t.length > 2 && !STOP_WORDS.has(t));
  const scores: Record<string, number> = {};

  for (const token of tokens) {
    for (const [phrase, entries] of Object.entries(index)) {
      const phraseTokens = phrase.split(" ");
      for (const pt of phraseTokens) {
        let sim = 0;
        if (token === pt) {
          sim = 1;
        } else {
          const threshold = pt.length <= 4 ? 0.6 : 0.8;
          const s = similarity(token, pt);
          if (s >= threshold) sim = s;
        }
        if (sim > 0) {
          for (const entry of entries) {
            const contribution = (entry.weight / 10) * sim;
            scores[entry.mapsTo] = (scores[entry.mapsTo] || 0) + contribution;
          }
        }
      }
    }
  }

  const results: NLPResult[] = Object.entries(scores)
    .map(([mission, score]) => ({
      id: mission,
      mission,
      score: Math.min(score, 1),
    }))
    .sort((a, b) => b.score - a.score);

  return { normalized, results };
}

export function bestMission(
  input: string,
  minScore = 0.5,
  minMargin = 0.15
): { normalized: string; top: NLPResult | null; all: NLPResult[] } {
  const { normalized, results } = evaluate(input);

  if (results.length === 0) return { normalized, top: null, all: results };

  const top = results[0];
  if (top.score < minScore) return { normalized, top: null, all: results };

  if (results.length > 1) {
    const margin = top.score - results[1].score;
    if (margin < minMargin) return { normalized, top: null, all: results };
  }

  return { normalized, top, all: results };
}
