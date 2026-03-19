// components/LoadingSpinner.tsx

"use client";

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-6">
      {/* Outer ring */}
      <div className="relative h-20 w-20">
        <div className="absolute inset-0 rounded-full border-4 border-gray-800" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-yellow-400 animate-spin" />
        <div className="absolute inset-2 rounded-full border-4 border-transparent border-t-yellow-300/50 animate-spin [animation-duration:1.5s] [animation-direction:reverse]" />
        {/* Center dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-3 w-3 rounded-full bg-yellow-400 animate-pulse" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-gray-300 font-medium">Fetching LeetCode data…</p>
        <p className="text-gray-600 text-sm mt-1">Querying GraphQL API</p>
      </div>
    </div>
  );
}
