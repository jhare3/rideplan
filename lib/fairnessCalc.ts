// lib/fairnessCalc.ts
import { UsageEvent } from '../components/UsageTable';

export const calculateFairness = (events: UsageEvent[]) => {
  const counts: Record<string, number> = {};

  events.forEach((e) => {
    counts[e.owner] = (counts[e.owner] || 0) + 1;
  });

  return counts;
};
