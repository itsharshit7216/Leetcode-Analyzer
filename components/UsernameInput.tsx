// components/UsernameInput.tsx

"use client";

import { useState, FormEvent, KeyboardEvent } from "react";

interface UsernameInputProps {
  onSubmit: (username: string) => void;
  isLoading: boolean;
}

export default function UsernameInput({ onSubmit, isLoading }: UsernameInputProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (value.trim() && !isLoading) {
      onSubmit(value.trim());
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSubmit(e as unknown as FormEvent);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 w-full max-w-xl mx-auto"
    >
      <div className="relative flex-1 group">
        {/* Icon */}
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg pointer-events-none select-none">
          @
        </span>
        <input
          type="text"
          id="username-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="LeetCode username…"
          disabled={isLoading}
          autoComplete="off"
          spellCheck={false}
          className="w-full rounded-xl border border-gray-700 bg-[#161b22] pl-9 pr-4 py-3.5 text-white placeholder-gray-500
            outline-none ring-0 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20
            transition-all duration-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>

      <button
        type="submit"
        disabled={isLoading || !value.trim()}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-6 py-3.5
          text-sm font-semibold text-gray-900 shadow-lg shadow-yellow-400/20
          hover:bg-yellow-300 active:scale-95 transition-all duration-200
          disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-yellow-400"
      >
        {isLoading ? (
          <>
            <span className="h-4 w-4 rounded-full border-2 border-gray-900 border-t-transparent animate-spin" />
            Analyzing…
          </>
        ) : (
          <>
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
              />
            </svg>
            Analyze
          </>
        )}
      </button>
    </form>
  );
}
