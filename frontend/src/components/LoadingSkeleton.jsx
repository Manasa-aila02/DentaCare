import React from "react";

const SkeletonCard = () => (
  <div className="card p-5 animate-pulse">
    <div className="h-1 bg-gray-200 rounded mb-4" />
    <div className="flex gap-4 mb-4">
      <div className="w-16 h-16 rounded-2xl bg-gray-200 flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-5 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
        <div className="h-3 bg-gray-200 rounded w-2/3" />
      </div>
    </div>
    <div className="border-t border-gray-100 pt-4 space-y-2">
      <div className="h-3 bg-gray-200 rounded w-full" />
      <div className="h-3 bg-gray-200 rounded w-5/6" />
      <div className="h-3 bg-gray-200 rounded w-3/4" />
    </div>
    <div className="mt-4 flex justify-between items-center">
      <div className="h-6 bg-gray-200 rounded w-16" />
      <div className="h-9 bg-gray-200 rounded-xl w-32" />
    </div>
  </div>
);

export default function LoadingSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
