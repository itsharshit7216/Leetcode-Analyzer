// utils/suggestionEngine.ts
// Pure utility that generates AI-style recommendations from LeetCode stats

import type { LeetCodeData } from "@/lib/leetcodeApi";

export interface Suggestion {
  type: "info" | "warning" | "success" | "tip";
  title: string;
  body: string;
  icon: string;
}

export function generateSuggestions(data: LeetCodeData): Suggestion[] {
  const suggestions: Suggestion[] = [];
  const { totalSolved, easySolved, mediumSolved, hardSolved } = data;

  if (totalSolved === 0) {
    suggestions.push({
      type: "info",
      title: "Welcome to LeetCode!",
      body: "Start with Easy problems to build foundational skills. Try Arrays, Strings, and Hash Maps first.",
      icon: "🚀",
    });
    return suggestions;
  }

  const mediumRatio = totalSolved > 0 ? mediumSolved / totalSolved : 0;
  const hardRatio = totalSolved > 0 ? hardSolved / totalSolved : 0;
  const easyRatio = totalSolved > 0 ? easySolved / totalSolved : 0;

  // Easy-heavy profile
  if (easyRatio > 0.65 && totalSolved > 20) {
    suggestions.push({
      type: "warning",
      title: "Level Up Beyond Easy",
      body: `${Math.round(easyRatio * 100)}% of your solves are Easy. Interviewers expect Medium proficiency. Start with Two Pointers, Sliding Window, and Binary Search.`,
      icon: "⚠️",
    });
  }

  // Medium focus needed
  if (mediumRatio < 0.30 && totalSolved > 15) {
    suggestions.push({
      type: "tip",
      title: "Focus on Medium Problems",
      body: "Medium problems are the core of technical interviews. Practice Binary Search, Sliding Window, Greedy, and Recursion patterns.",
      icon: "🎯",
    });
  }

  // Hard problems: none
  if (hardSolved === 0 && totalSolved > 30) {
    suggestions.push({
      type: "tip",
      title: "Try Some Hard Problems",
      body: "You're ready for a Hard challenge! Start with Graph traversals (BFS/DFS) and introductory Dynamic Programming problems.",
      icon: "🔥",
    });
  }

  // Hard problems: low proportion but non-zero
  if (hardSolved > 0 && hardRatio < 0.10 && totalSolved > 50) {
    suggestions.push({
      type: "info",
      title: "Keep Pushing on Hard",
      body: "You've cracked your first Hard problems! Increase consistency — aim for 1 Hard problem per week. Focus on DP, Graph Algorithms, and Bit Manipulation.",
      icon: "💪",
    });
  }

  // Well-balanced profile
  if (mediumRatio >= 0.40 && hardRatio >= 0.10 && totalSolved > 50) {
    suggestions.push({
      type: "success",
      title: "Great Balance!",
      body: "Your Medium/Hard ratio looks interview-ready. Now focus on speed and optimality. Practice timed contests and revisit your wrong submissions.",
      icon: "✅",
    });
  }

  // Topic diversification
  const uniqueTopics = data.topicTags.length;
  if (uniqueTopics < 5 && totalSolved > 20) {
    suggestions.push({
      type: "warning",
      title: "Diversify Your Topics",
      body: "You've solved problems in only a few topic areas. Broaden your skills: try Tree traversals, Linked Lists, Stack/Queue, and Heap problems.",
      icon: "📚",
    });
  }

  // Consistency nudge based on calendar
  const activeDays = data.submissionCalendar.filter((e) => e.count > 0).length;
  if (activeDays < 10 && totalSolved > 10) {
    suggestions.push({
      type: "tip",
      title: "Build a Daily Habit",
      body: "Consistency beats cramming. Aim for at least 1 problem per day. Even on busy days, 15 minutes of practice compounds significantly over time.",
      icon: "📅",
    });
  }

  if (activeDays >= 30) {
    suggestions.push({
      type: "success",
      title: "Amazing Consistency!",
      body: `You've been active for ${activeDays}+ days in the last 6 months. Keep the streak alive and start participating in weekly LeetCode contests!`,
      icon: "🏆",
    });
  }

  return suggestions;
}
