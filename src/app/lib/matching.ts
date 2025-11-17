// src/app/lib/matching.ts

import { Volunteer, Shift } from '../data/mockData';

export interface MatchResult {
  volunteer: Volunteer;
  score: number;
  reasons: string[];
}

export const calculateMatchScore = (volunteer: Volunteer, shift: Shift) => {
  let score = 0;
  const reasons: string[] = [];

  // +2 points for availability match
  if (volunteer.availability.includes(shift.dayOfWeek)) {
    score += 2;
    reasons.push(`Available on ${shift.dayOfWeek}`);
  }

  // +1 point for specialty match
  if (volunteer.specialty === shift.specialty) {
    score += 1;
    reasons.push("Specialty match");
  }

  // +1 bonus for same city
  if (volunteer.city === shift.city) {
    score += 1;
    reasons.push("Same city");
  }

  return { score, reasons };
};

export const findTopMatches = (volunteers: Volunteer[], shift: Shift): MatchResult[] => {
  const matches = volunteers.map(volunteer => {
    const { score, reasons } = calculateMatchScore(volunteer, shift);
    return {
      volunteer,
      score,
      reasons
    };
  });

  // Sort by score (descending) and return top 3
  return matches
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
};