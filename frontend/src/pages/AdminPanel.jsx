import React, { useState, useEffect, useCallback } from "react";
import { fetchAppointments, updateAppointmentStatus, deleteAppointment, addDentist } from "../utils/api";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

const STATUS_COLORS = {
  Booked: "badge-booked",
  Completed: "badge-completed",
  Cancelled: "badge-cancelled",
};

const STATUS_OPTIONS = ["Booked", "Completed", "Cancelled"];

function AddDentistModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    name: "", qualification: "", specialization: "General Dentistry",
    yearsOfExperience: "", clinicName: "", address: "", location: "",
    consultationFee: "500", photo: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      await addDentist({ ...form, yearsOfExperience: parseInt(form.yearsOfExperience), consultationFee: parseInt(form.consultationFee) });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "name", label: "Full Name", placeholder: "Dr. John Smith", required: true },
    { name: "qualification", label: "Qualification", placeholder: "BDS, MDS", required: true },
    { name: "clinicName", label: "Clinic Name", placeholder: "SmileCare Dental", required: true },
    { name: "address", label: "Address", placeholder: "123, Main Street", required: true },
    { name: "location", label: "City/Location", placeholder: "Hyderabad", required: true },
    { name: "photo", label: "Photo URL", placeholder: "https://...", required: false },
  ];

  const specializations = [
    "General Dentistry", "Orthodontics", "Periodontics", "Root Canal Specialist",
    "Cosmetic Dentistry", "Pediatric Dentistry", "Oral & Maxillofacial Surgery", "Dentures & Implants",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
          <h2 className="font-display text-xl text-gray-900">Add New Dentist</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-400 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">{error}</div>}
          {fields.map(({ name, label, placeholder, required }) => (
            <div key={name}>
              <label className="label">{label} {required && <span className="text-red-500">*</span>}</label>
              <input name={name} value={form[name]} onChange={handleChange} placeholder={placeholder} required={required} className="input-field" />
            </div>
          ))}
          <div>
            <label className="label">Specialization</label>
            <select name="specialization" value={form.specialization} onChange={handleChange} className="input-field">
              {specializations.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Years of Experience <span className="text-red-500">*</span></label>
              <input name="yearsOfExperience" type="number" min="0" value={form.yearsOfExperience} onChange={handleChange} placeholder="e.g. 5" required className="input-field" />
            </div>
            <div>
              <label className="label">Consultation Fee (₹)</label>
              <input name="consultationFee" type="number" min="0" value={form.consultationFee} onChange={handleChange} className="input-field" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" disabled={loading} className="btn-primary flex-1">
              {loading ? "Adding..." : "Add Dentist"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminPanel() {
  const [appointments, setAppointments] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [showAddDentist, setShowAddDentist] = useState(false);
  const [actionLoading, setActionLoading] = useState({});
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadAppointments = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const data = await fetchAppointments({ status: statusFilter, page, limit: 10 });
      setAppointments(data.data);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, page]);

  useEffect(() => { loadAppointments(); }, [loadAppointments]);

  const handleStatusChange = async (id, status) => {
    setActionLoading((a) => ({ ...a, [id + "status"]: true }));
    try {
      await updateAppointmentStatus(id, status);
      setAppointments((prev) => prev.map((a) => a._id === id ? { ...a, status } : a));
      showToast("Status updated successfully");
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setActionLoading((a) => ({ ...a, [id + "status"]: false }));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this appointment?")) return;
    setActionLoading((a) => ({ ...a, [id + "delete"]: true }));
    try {
      await deleteAppointment(id);
      setAppointments((prev) => prev.filter((a) => a._id !== id));
      showToast("Appointment deleted");
      if (appointments.length === 1 && page > 1) setPage(page - 1);
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setActionLoading((a) => ({ ...a, [id + "delete"]: false }));
    }
  };

  const stats = {
    total: pagination?.total || 0,
    booked: appointments.filter((a) => a.status === "Booked").length,
    completed: appointments.filter((a) => a.status === "Completed").length,
    cancelled: appointments.filter((a) => a.status === "Cancelled").length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg text-sm font-semibold animate-slide-in ${
          toast.type === "error" ? "bg-red-500 text-white" : "bg-teal-600 text-white"
        }`}>
          {toast.message}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="section-title">Admin Panel</h1>
          <p className="text-gray-500 mt-1">Manage appointments and dentist records</p>
        </div>
        <div className="flex gap-3">
          <button onClick={loadAppointments} className="btn-secondary text-sm flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
          <button onClick={() => setShowAddDentist(true)} className="btn-primary text-sm flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add Dentist
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Appointments", value: pagination?.total ?? "—", color: "text-gray-800", bg: "bg-gray-50" },
          { label: "Booked", value: stats.booked, color: "text-blue-700", bg: "bg-blue-50" },
          { label: "Completed", value: stats.completed, color: "text-green-700", bg: "bg-green-50" },
          { label: "Cancelled", value: stats.cancelled, color: "text-red-700", bg: "bg-red-50" },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={"rounded-2xl p-4 text-center border border-gray-100 shadow-sm " + bg}>
            <p className={"text-2xl font-display font-bold " + color}>{value}</p>
            <p className="text-xs text-gray-500 mt-0.5 font-medium">{label}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="card p-4 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <h2 className="font-semibold text-gray-800 flex items-center gap-2">
            <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            All Appointments
          </h2>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => { setStatusFilter(""); setPage(1); }}
              className={"text-sm px-3 py-1.5 rounded-lg font-semibold transition-colors " + (!statusFilter ? "bg-teal-600 text-white" : "text-gray-600 hover:bg-gray-100")}
            >All</button>
            {STATUS_OPTIONS.map((s) => (
              <button
                key={s}
                onClick={() => { setStatusFilter(s); setPage(1); }}
                className={"text-sm px-3 py-1.5 rounded-lg font-semibold transition-colors " + (statusFilter === s ? "bg-teal-600 text-white" : "text-gray-600 hover:bg-gray-100")}
              >{s}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Table / Content */}
      {loading ? (
        <LoadingSpinner message="Loading appointments..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={loadAppointments} />
      ) : appointments.length === 0 ? (
        <div className="card p-16 flex flex-col items-center gap-4 text-center">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-3xl">📅</div>
          <div>
            <h3 className="font-semibold text-gray-700">No appointments {statusFilter && `with status "${statusFilter}"`}</h3>
            <p className="text-gray-400 text-sm mt-1">Appointments booked by patients will appear here</p>
          </div>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="card overflow-hidden hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {["#", "Patient", "Age", "Gender", "Appointment Date", "Dentist", "Clinic", "Status", "Actions"].map((h) => (
                      <th key={h} className="text-left px-4 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {appointments.map((apt, i) => (
                    <tr key={apt._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-4 py-4 text-sm text-gray-400 font-medium">{(page - 1) * 10 + i + 1}</td>
                      <td className="px-4 py-4">
                        <span className="font-semibold text-gray-800 text-sm">{apt.patientName}</span>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">{apt.age}</td>
                      <td className="px-4 py-4 text-sm text-gray-600">{apt.gender}</td>
                      <td className="px-4 py-4 text-sm text-gray-600 whitespace-nowrap">
                        {new Date(apt.appointmentDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </td>
                      <td className="px-4 py-4 text-sm font-medium text-gray-800 whitespace-nowrap">{apt.dentist?.name || "—"}</td>
                      <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">{apt.dentist?.clinicName || "—"}</td>
                      <td className="px-4 py-4">
                        <select
                          value={apt.status}
                          disabled={actionLoading[apt._id + "status"]}
                          onChange={(e) => handleStatusChange(apt._id, e.target.value)}
                          className={"text-xs font-semibold rounded-lg px-2.5 py-1.5 border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-400 " +
                            (apt.status === "Booked" ? "bg-blue-100 text-blue-700" :
                             apt.status === "Completed" ? "bg-green-100 text-green-700" :
                             "bg-red-100 text-red-700")}
                        >
                          {STATUS_OPTIONS.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-4">
                        <button
                          onClick={() => handleDelete(apt._id)}
                          disabled={actionLoading[apt._id + "delete"]}
                          className="text-xs text-red-500 hover:text-red-700 font-semibold hover:underline disabled:opacity-50"
                        >
                          {actionLoading[apt._id + "delete"] ? "..." : "Delete"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {appointments.map((apt, i) => (
              <div key={apt._id} className="card p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-gray-800">{apt.patientName}</p>
                    <p className="text-sm text-gray-500">{apt.age} yrs · {apt.gender}</p>
                  </div>
                  <span className={STATUS_COLORS[apt.status] + " badge"}>{apt.status}</span>
                </div>
                <div className="text-sm space-y-1 text-gray-600">
                  <p><span className="font-medium text-gray-700">Date:</span> {new Date(apt.appointmentDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                  <p><span className="font-medium text-gray-700">Dentist:</span> {apt.dentist?.name || "—"}</p>
                  <p><span className="font-medium text-gray-700">Clinic:</span> {apt.dentist?.clinicName || "—"}</p>
                </div>
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-gray-100">
                  <select
                    value={apt.status}
                    onChange={(e) => handleStatusChange(apt._id, e.target.value)}
                    className="text-xs font-semibold rounded-lg px-3 py-1.5 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white"
                  >
                    {STATUS_OPTIONS.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <button onClick={() => handleDelete(apt._id)} className="text-xs text-red-500 hover:text-red-700 font-semibold">Delete</button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              <button onClick={() => setPage(page - 1)} disabled={page === 1} className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-40">Prev</button>
              <span className="px-4 py-2 text-sm font-medium text-gray-700">Page {page} of {pagination.totalPages}</span>
              <button onClick={() => setPage(page + 1)} disabled={page === pagination.totalPages} className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-40">Next</button>
            </div>
          )}
        </>
      )}

      {/* Add Dentist Modal */}
      {showAddDentist && (
        <AddDentistModal
          onClose={() => setShowAddDentist(false)}
          onSuccess={() => showToast("Dentist added successfully!")}
        />
      )}
    </div>
  );
}
