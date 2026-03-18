import React, { useState } from "react";
import { createAppointment } from "../utils/api";

const CloseIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const SuccessAnimation = () => (
  <div className="text-center py-8 animate-slide-up">
    <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
      <svg className="w-10 h-10 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </div>
    <h3 className="font-display text-2xl text-gray-900 mb-2">Appointment Booked!</h3>
    <p className="text-gray-600 text-sm max-w-xs mx-auto">
      Your appointment has been successfully scheduled. We'll see you soon!
    </p>
  </div>
);

const initialForm = {
  patientName: "",
  age: "",
  gender: "",
  appointmentDate: "",
  notes: "",
  contactNumber: "",
};

export default function BookingModal({ dentist, onClose }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

  const getTodayStr = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1); // minimum: tomorrow
    return d.toISOString().split("T")[0];
  };

  const validate = () => {
    const errs = {};
    if (!form.patientName.trim()) errs.patientName = "Patient name is required";
    else if (form.patientName.trim().length < 2) errs.patientName = "Name must be at least 2 characters";

    if (!form.age) errs.age = "Age is required";
    else if (form.age < 1 || form.age > 120) errs.age = "Enter a valid age (1–120)";

    if (!form.gender) errs.gender = "Please select gender";

    if (!form.appointmentDate) errs.appointmentDate = "Appointment date is required";
    else if (new Date(form.appointmentDate) <= new Date()) {
      errs.appointmentDate = "Appointment must be in the future";
    }

    if (form.contactNumber && !/^\d{10}$/.test(form.contactNumber)) {
      errs.contactNumber = "Enter a valid 10-digit number";
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setApiError("");
    try {
      await createAppointment({
        patientName: form.patientName.trim(),
        age: parseInt(form.age),
        gender: form.gender,
        appointmentDate: new Date(form.appointmentDate).toISOString(),
        notes: form.notes.trim(),
        contactNumber: form.contactNumber.trim(),
        dentist: dentist._id,
      });
      setSuccess(true);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="modal-overlay fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="modal-content bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h2 className="font-display text-xl text-gray-900">Book Appointment</h2>
            <p className="text-sm text-teal-600 font-semibold mt-0.5">{dentist.name}</p>
            <p className="text-xs text-gray-500">{dentist.clinicName} · {dentist.location}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {success ? (
            <>
              <SuccessAnimation />
              <button onClick={onClose} className="btn-primary w-full mt-6">
                Done
              </button>
            </>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* API Error */}
              {apiError && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                  {apiError}
                </div>
              )}

              {/* Patient Name */}
              <div>
                <label className="label">Patient Name *</label>
                <input
                  type="text"
                  name="patientName"
                  value={form.patientName}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className={`input-field ${errors.patientName ? "border-red-400 focus:ring-red-400" : ""}`}
                />
                {errors.patientName && (
                  <p className="text-red-500 text-xs mt-1">{errors.patientName}</p>
                )}
              </div>

              {/* Age & Gender */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Age *</label>
                  <input
                    type="number"
                    name="age"
                    value={form.age}
                    onChange={handleChange}
                    placeholder="Your age"
                    min="1"
                    max="120"
                    className={`input-field ${errors.age ? "border-red-400 focus:ring-red-400" : ""}`}
                  />
                  {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
                </div>
                <div>
                  <label className="label">Gender *</label>
                  <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    className={`input-field ${errors.gender ? "border-red-400 focus:ring-red-400" : ""}`}
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
                </div>
              </div>

              {/* Appointment Date */}
              <div>
                <label className="label">Appointment Date *</label>
                <input
                  type="date"
                  name="appointmentDate"
                  value={form.appointmentDate}
                  onChange={handleChange}
                  min={getTodayStr()}
                  className={`input-field ${errors.appointmentDate ? "border-red-400 focus:ring-red-400" : ""}`}
                />
                {errors.appointmentDate && (
                  <p className="text-red-500 text-xs mt-1">{errors.appointmentDate}</p>
                )}
              </div>

              {/* Contact */}
              <div>
                <label className="label">Contact Number <span className="text-gray-400 font-normal">(optional)</span></label>
                <input
                  type="tel"
                  name="contactNumber"
                  value={form.contactNumber}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  className={`input-field ${errors.contactNumber ? "border-red-400 focus:ring-red-400" : ""}`}
                />
                {errors.contactNumber && (
                  <p className="text-red-500 text-xs mt-1">{errors.contactNumber}</p>
                )}
              </div>

              {/* Notes */}
              <div>
                <label className="label">Notes <span className="text-gray-400 font-normal">(optional)</span></label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Any specific concerns or notes..."
                  rows={3}
                  className="input-field resize-none"
                />
              </div>

              {/* Consultation Fee */}
              <div className="bg-teal-50 rounded-xl px-4 py-3 flex justify-between items-center">
                <span className="text-sm text-teal-700 font-medium">Consultation Fee</span>
                <span className="font-bold text-teal-800 text-lg">₹{dentist.consultationFee}</span>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={onClose} className="btn-secondary flex-1">
                  Cancel
                </button>
                <button type="submit" className="btn-primary flex-1" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Booking...
                    </span>
                  ) : (
                    "Confirm Booking"
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
