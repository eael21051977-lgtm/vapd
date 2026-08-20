// lib/scoring.ts
import { AreaKey, CAREER_AREAS, INITIAL_SCORES, TestOption } from "./testData";

export type Scores = Record<AreaKey, number>;

export function createInitialScores(): Scores {
  return { ...INITIAL_SCORES };
}

// Suma inmutable: nunca muta el estado anterior, evita sumar dos veces
// la misma respuesta porque siempre parte de "current".
export function applyOption(current: Scores, option: TestOption): Scores {
  const next: Scores = { ...current };

  (Object.keys(option.scores) as AreaKey[]).forEach((key) => {
    const value = option.scores[key];
    if (typeof value === "number" && Number.isFinite(value)) {
      next[key] = (next[key] ?? 0) + value;
    }
  });

  return next;
}

export interface RankingEntry {
  area: AreaKey;
  label: string;
  score: number;
}

export function computeRanking(scores: Scores): RankingEntry[] {
  return (Object.entries(scores) as [AreaKey, number][])
    .map(([area, score]) => ({ area, label: CAREER_AREAS[area], score }))
    .sort((a, b) => b.score - a.score);
}
