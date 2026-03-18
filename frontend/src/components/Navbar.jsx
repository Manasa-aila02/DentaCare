import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const ToothIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="2">
    <path
      d="M12 2C9.5 2 7 3.5 6 5.5C4.5 5 3 6 3 8C3 10 4 11.5 5 12.5C5 15 5.5 20 8 22C9 22 9.5 20 10 18C10.5 16 11 15 12 15C13 15 13.5 16 14 18C14.5 20 15 22 16 22C18.5 20 19 15 19 12.5C20 11.5 21 10 21 8C21 6 19.5 5 18 5.5C17 3.5 14.5 2 12 2Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Check if admin is logged in
  const isAdmin = !!localStorage.getItem("adminToken");

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    navigate("/admin/login");
  };

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  const navLinks = [
    { to: "/", label: "Find Dentists" },
    { to: "/admin", label: "Admin Panel" },

  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="text-teal-600 group-hover:text-teal-700 transition-colors">
              <ToothIcon />
            </span>
            <span className="font-display text-xl text-gray-900">
              Denta<span className="text-teal-600">Care</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  location.pathname === to
                    ? "text-teal-700 bg-teal-50"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {label}
              </Link>
            ))}

            {/* Show Logout if admin logged in, else show Book Now */}
            {isAdmin ? (
              <button
                onClick={handleLogout}
                className="ml-3 text-sm font-semibold text-red-500 hover:text-red-700 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
              >
                Logout
              </button>
            ) : (
              <a
               href="/#dentists" className="ml-3 btn-primary text-sm !py-2"
  onClick={(e) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      const section = document.getElementById("dentists");
      if (section) section.scrollIntoView({ behavior: "smooth" });
    }
    
  }}
>
  Book Now
</a>
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden py-3 border-t border-gray-100 animate-fade-in">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`block px-4 py-3 rounded-lg font-semibold transition-colors ${
                  location.pathname === to
                    ? "text-teal-700 bg-teal-50"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {label}
              </Link>
            ))}

            {/* Show Logout in mobile if admin logged in */}
            {isAdmin && (
              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-3 rounded-lg font-semibold text-red-500 hover:bg-red-50 transition-colors"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}