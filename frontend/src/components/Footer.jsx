import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="font-display text-xl text-white">
              Denta<span className="text-teal-400">Care</span>
            </span>
            <p className="text-sm mt-1">Your smile, our priority.</p>
          </div>
          <div className="flex gap-6 text-sm">
            <Link to="/" className="hover:text-white transition-colors">Find Dentists</Link>
            <Link to="/admin" className="hover:text-white transition-colors">Admin Panel</Link>
          </div>
          <p className="text-sm">© {new Date().getFullYear()} DentaCare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
