import React, { useState } from "react";
import { createAppointment } from "../utils/api";

const XIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg className="w-14 h-14 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const initialForm = { patientName: "", age: "", gender: "", appointmentDate: "", contactNumber: "", notes: "" };

export default function BookAppointmentModal({ dentist, onClose }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const validate = () => {
    const e = {};
    if (!form.patientName.trim()) e.patientName = "Patient name is required";
    else if (form.patientName.trim().length < 2) e.patientName = "Name must be at least 2 characters";
    if (!form.age) e.age = "Age is required";
    else if (parseInt(form.age) < 1 || parseInt(form.age) > 120) e.age = "Enter a valid age (1-120)";
    if (!form.gender) e.gender = "Please select a gender";
    if (!form.appointmentDate) e.appointmentDate = "Appointment date is required";
    else if (form.appointmentDate <= today) e.appointmentDate = "Please select a future date";
    if (form.contactNumber && !/^[6-9]\d{9}$/.test(form.contactNumber))
      e.contactNumber = "Enter a valid 10-digit mobile number";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
    setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setLoading(true);
    try {
      await createAppointment({ ...form, age: parseInt(form.age), dentist: dentist._id });
      setSuccess(true);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-content bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl z-10">
          <div>
            <h2 className="font-display text-xl text-gray-900">Book Appointment</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              with <span className="font-semibold text-teal-700">{dentist.name}</span>
              {" "}— {dentist.clinicName}
            </p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
            <XIcon />
          </button>
        </div>

        {/* Success State */}
        {success ? (
          <div className="p-10 flex flex-col items-center text-center gap-4 animate-fade-in">
            <CheckCircleIcon />
            <div>
              <h3 className="font-display text-2xl text-gray-900">Appointment Booked!</h3>
              <p className="text-gray-500 mt-2 text-sm">
                Your appointment with <strong>{dentist.name}</strong> at{" "}
                <strong>{dentist.clinicName}</strong> has been successfully scheduled for{" "}
                <strong>
                  {new Date(form.appointmentDate).toLocaleDateString("en-IN", {
                    weekday: "long", year: "numeric", month: "long", day: "numeric",
                  })}
                </strong>.
              </p>
            </div>
            <div className="bg-teal-50 rounded-xl p-4 w-full text-left text-sm space-y-1.5 mt-2">
              <div className="flex justify-between"><span className="text-gray-500">Patient</span><span className="font-semibold">{form.patientName}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Age / Gender</span><span className="font-semibold">{form.age} / {form.gender}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Dentist</span><span className="font-semibold">{dentist.name}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Status</span><span className="badge-booked">Booked</span></div>
            </div>
            <button onClick={onClose} className="btn-primary w-full mt-2">Close</button>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {apiError && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                {apiError}
              </div>
            )}

            {/* Patient Name */}
            <div>
              <label className="label">Patient Name <span className="text-red-500">*</span></label>
              <input
                name="patientName" value={form.patientName} onChange={handleChange}
                placeholder="Enter full name" className={"input-field " + (errors.patientName ? "border-red-400 bg-red-50" : "")}
              />
              {errors.patientName && <p className="text-red-500 text-xs mt-1">{errors.patientName}</p>}
            </div>

            {/* Age + Gender */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Age <span className="text-red-500">*</span></label>
                <input
                  name="age" type="number" min="1" max="120" value={form.age} onChange={handleChange}
                  placeholder="e.g. 28" className={"input-field " + (errors.age ? "border-red-400 bg-red-50" : "")}
                />
                {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
              </div>
              <div>
                <label className="label">Gender <span className="text-red-500">*</span></label>
                <select
                  name="gender" value={form.gender} onChange={handleChange}
                  className={"input-field " + (errors.gender ? "border-red-400 bg-red-50" : "")}
                >
                  <option value="">Select</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
                {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
              </div>
            </div>

            {/* Appointment Date */}
            <div>
              <label className="label">Appointment Date <span className="text-red-500">*</span></label>
              <input
                name="appointmentDate" type="date" min={today} value={form.appointmentDate} onChange={handleChange}
                className={"input-field " + (errors.appointmentDate ? "border-red-400 bg-red-50" : "")}
              />
              {errors.appointmentDate && <p className="text-red-500 text-xs mt-1">{errors.appointmentDate}</p>}
            </div>

            {/* Contact Number (optional) */}
            <div>
              <label className="label">Contact Number <span className="text-gray-400 font-normal">(optional)</span></label>
              <input
                name="contactNumber" type="tel" value={form.contactNumber} onChange={handleChange}
                placeholder="10-digit mobile number" className={"input-field " + (errors.contactNumber ? "border-red-400 bg-red-50" : "")}
              />
              {errors.contactNumber && <p className="text-red-500 text-xs mt-1">{errors.contactNumber}</p>}
            </div>

            {/* Notes (optional) */}
            <div>
              <label className="label">Notes <span className="text-gray-400 font-normal">(optional)</span></label>
              <textarea
                name="notes" value={form.notes} onChange={handleChange} rows={2}
                placeholder="Any concerns or symptoms..." className="input-field resize-none"
              />
            </div>

            {/* Available days info */}
            {dentist.availableDays?.length > 0 && (
              <div className="bg-teal-50 rounded-xl px-4 py-3 text-sm">
                <span className="font-semibold text-teal-800">Available days: </span>
                <span className="text-teal-700">{dentist.availableDays.join(", ")}</span>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
              <button type="submit" disabled={loading} className="btn-primary flex-1">
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Booking...
                  </span>
                ) : "Confirm Booking"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
