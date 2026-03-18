import React, { useState } from "react";
import StarRating from "./StarRating";

const LocationIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const ClockIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const HospitalIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

export default function DentistCard({ dentist, onBookAppointment }) {
  const [imgError, setImgError] = useState(false);

  const initials = dentist.name
    .split(" ")
    .filter((_, i) => i > 0)
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const specializationColors = {
    Orthodontics: "bg-purple-100 text-purple-700",
    Periodontics: "bg-blue-100 text-blue-700",
    "Root Canal Specialist": "bg-red-100 text-red-700",
    "Cosmetic Dentistry": "bg-pink-100 text-pink-700",
    "Pediatric Dentistry": "bg-yellow-100 text-yellow-700",
    "Oral & Maxillofacial Surgery": "bg-orange-100 text-orange-700",
    "Dentures & Implants": "bg-indigo-100 text-indigo-700",
    "General Dentistry": "bg-teal-100 text-teal-700",
  };

  const specColor = specializationColors[dentist.specialization] || "bg-teal-100 text-teal-700";

  return (
    <div className="card group flex flex-col overflow-hidden animate-slide-up hover:-translate-y-1 transition-all duration-300">
      <div className="h-1.5 bg-gradient-to-r from-teal-400 to-cyan-400" />
      <div className="p-5 flex flex-col flex-1 gap-4">
        <div className="flex gap-4 items-start">
          <div className="relative flex-shrink-0">
            {!imgError && dentist.photo ? (
              <img
                src={dentist.photo}
                alt={dentist.name}
                onError={() => setImgError(true)}
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-teal-100"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center ring-2 ring-teal-100">
                <span className="text-white font-bold text-xl">{initials}</span>
              </div>
            )}
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 border-2 border-white rounded-full" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-lg text-gray-900 leading-tight truncate">{dentist.name}</h3>
            <p className="text-sm text-gray-500 font-medium truncate">{dentist.qualification}</p>
            <div className="mt-1.5">
              <StarRating rating={dentist.rating} />
            </div>
          </div>
        </div>
        <div>
          <span className={"text-xs font-semibold px-2.5 py-1 rounded-full " + specColor}>
            {dentist.specialization}
          </span>
        </div>
        <div className="space-y-2 text-sm flex-1">
          <div className="flex items-start gap-2 text-gray-600">
            <HospitalIcon />
            <span className="font-medium text-gray-800 truncate">{dentist.clinicName}</span>
          </div>
          <div className="flex items-start gap-2 text-gray-500">
            <LocationIcon />
            <span className="leading-snug line-clamp-2">{dentist.address}, {dentist.location}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500">
            <ClockIcon />
            <span>{dentist.yearsOfExperience} years of experience</span>
          </div>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-400 font-medium">Consultation Fee</p>
            <p className="text-base font-bold text-teal-700">Rs. {dentist.consultationFee}</p>
          </div>
          <button onClick={() => onBookAppointment(dentist)} className="btn-primary text-sm !py-2.5 !px-4">
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
}
