import React from "react";

export default function StatsBar({ total }) {
  const stats = [
    { label: "Verified Dentists", value: total || "50+" },
    { label: "Specializations", value: "8+" },
    { label: "Cities", value: "10+" },
    { label: "Happy Patients", value: "5000+" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-8">
      {stats.map(({ label, value }) => (
        <div key={label} className="bg-white rounded-2xl p-4 text-center border border-gray-100 shadow-sm">
          <p className="text-2xl font-display font-bold text-teal-700">{value}</p>
          <p className="text-xs text-gray-500 mt-0.5 font-medium">{label}</p>
        </div>
      ))}
    </div>
  );
}
