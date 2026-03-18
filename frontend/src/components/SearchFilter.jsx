import React, { useState } from "react";

const SearchIcon = () => (
  <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const specializations = [
  "All",
  "General Dentistry",
  "Orthodontics",
  "Periodontics",
  "Endodontics",
  "Pediatric Dentistry",
  "Cosmetic Dentistry",
  "Oral & Maxillofacial Surgery",
  "Dentures & Implants",
  "Root Canal Specialist",
];

const locations = ["All", "Hyderabad", "Bangalore", "Mumbai", "Delhi", "Chennai", "Pune"];

export default function SearchFilter({ onSearch, loading }) {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [specialization, setSpecialization] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({
      search: search.trim(),
      location: location === "All" ? "" : location,
      specialization: specialization === "All" ? "" : specialization,
    });
  };

  const handleReset = () => {
    setSearch("");
    setLocation("");
    setSpecialization("");
    onSearch({});
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <form onSubmit={handleSearch} className="flex flex-col gap-4">
        {/* Search input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <SearchIcon />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by dentist name, clinic..."
            className="input-field pl-10"
          />
        </div>

        {/* Filters row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="input-field flex-1"
          >
            <option value="">All Locations</option>
            {locations.slice(1).map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>

          <select
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            className="input-field flex-1"
          >
            <option value="">All Specializations</option>
            {specializations.slice(1).map((spec) => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </select>

          <div className="flex gap-2">
            <button type="submit" className="btn-primary flex-1 sm:flex-none" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="btn-secondary flex-1 sm:flex-none"
            >
              Reset
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
