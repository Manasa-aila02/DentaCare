import React, { useState, useEffect, useCallback } from "react";
import { fetchDentists } from "../utils/api";
import DentistCard from "../components/DentistCard";
import BookAppointmentModal from "../components/BookAppointmentModal";
import SearchBar from "../components/SearchBar";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import Pagination from "../components/Pagination";
import StatsBar from "../components/StatsBar";

const LIMIT = 9;

export default function Home() {
  const [dentists, setDentists] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedDentist, setSelectedDentist] = useState(null);
  const [filters, setFilters] = useState({ search: "", location: "", specialization: "" });
  const [page, setPage] = useState(1);

  const loadDentists = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchDentists({ ...filters, page, limit: LIMIT });
      setDentists(data.data);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    const timer = setTimeout(loadDentists, 300);
    return () => clearTimeout(timer);
  }, [loadDentists]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleClearFilters = () => {
    setFilters({ search: "", location: "", specialization: "" });
    setPage(1);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-700 via-teal-600 to-cyan-500 text-white">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5" />
          <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-white/5" />
          <div className="absolute top-10 left-1/3 w-48 h-48 rounded-full bg-white/5" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
              Trusted by 5,000+ patients
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
              Find Your Perfect<br />
              <span className="text-teal-200">Dental Care</span>
            </h1>
            <p className="text-teal-100 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
              Book appointments with verified, experienced dentists near you. Quick, easy, and hassle-free.
            </p>
            <div className="flex gap-3 flex-wrap">
              <a href="#dentists" className="bg-white text-teal-700 hover:bg-teal-50 font-semibold px-6 py-3 rounded-xl transition-all shadow-sm hover:shadow-md">
                Find Dentists
              </a>
              <a href="#how" className="border border-white/40 hover:bg-white/10 font-semibold px-6 py-3 rounded-xl transition-all">
                How it Works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how" className="py-12 bg-gray-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-center">
            {[
              { step: "1", title: "Browse Dentists", desc: "Filter by location & specialty" },
              { step: "2", title: "Book Appointment", desc: "Fill a simple form in seconds" },
              { step: "3", title: "Get Confirmed", desc: "Receive instant confirmation" },
            ].map(({ step, title, desc }, i) => (
              <React.Fragment key={step}>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white font-display text-xl flex items-center justify-center shadow-sm">
                    {step}
                  </div>
                  <p className="font-semibold text-gray-800">{title}</p>
                  <p className="text-sm text-gray-500">{desc}</p>
                </div>
                {i < 2 && (
                  <div className="hidden sm:block text-gray-300 text-3xl">→</div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Main Dentist Section */}
      <section id="dentists" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats */}
        <StatsBar total={pagination?.total} />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="section-title">Our Dentists</h2>
            {pagination && !loading && (
              <p className="text-gray-500 text-sm mt-1">
                {pagination.total} dentist{pagination.total !== 1 ? "s" : ""} found
              </p>
            )}
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mb-8">
          <SearchBar filters={filters} onChange={handleFilterChange} onClear={handleClearFilters} />
        </div>

        {/* Content */}
        {loading ? (
          <LoadingSpinner message="Finding dentists near you..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={loadDentists} />
        ) : dentists.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-3xl">🦷</div>
            <div>
              <h3 className="font-semibold text-gray-700 text-lg">No dentists found</h3>
              <p className="text-gray-400 text-sm mt-1">Try adjusting your search filters</p>
            </div>
            <button onClick={handleClearFilters} className="btn-secondary text-sm">Clear Filters</button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {dentists.map((d) => (
                <DentistCard
                  key={d._id}
                  dentist={d}
                  onBookAppointment={setSelectedDentist}
                />
              ))}
            </div>
            <Pagination pagination={pagination} onPageChange={setPage} />
          </>
        )}
      </section>

      {/* Booking Modal */}
      {selectedDentist && (
        <BookAppointmentModal
          dentist={selectedDentist}
          onClose={() => setSelectedDentist(null)}
        />
      )}
    </>
  );
}
