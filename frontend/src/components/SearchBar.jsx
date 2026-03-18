import React from "react";

export default function SearchBar({ filters, onChange, onClear }) {
  const handleChange = (e) => {
    onChange({ ...filters, [e.target.name]: e.target.value });
  };

  const hasFilters = filters.search || filters.location || filters.specialization;

  const specializations = [
    "General Dentistry", "Orthodontics", "Periodontics", "Root Canal Specialist",
    "Cosmetic Dentistry", "Pediatric Dentistry", "Oral & Maxillofacial Surgery", "Dentures & Implants",
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Search */}
        <div className="relative">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            name="search" value={filters.search} onChange={handleChange}
            placeholder="Search by name or clinic..."
            className="input-field pl-10"
          />
        </div>

        {/* Location */}
        <div className="relative">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <input
            name="location" value={filters.location} onChange={handleChange}
            placeholder="Location..."
            className="input-field pl-10"
          />
        </div>

        {/* Specialization */}
        <div className="flex gap-2">
          <select
            name="specialization" value={filters.specialization} onChange={handleChange}
            className="input-field flex-1"
          >
            <option value="">All Specializations</option>
            {specializations.map((s) => <option key={s}>{s}</option>)}
          </select>
          {hasFilters && (
            <button
              onClick={onClear}
              className="px-3 py-2.5 rounded-xl border border-gray-200 text-gray-500 hover:text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium whitespace-nowrap"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
