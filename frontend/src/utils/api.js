const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// ── Auth Helpers ──────────────────────────────────────────────────────────────
const getToken = () => localStorage.getItem("adminToken");

const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`,
});

// ── Response Handler ──────────────────────────────────────────────────────────
const handleResponse = async (res) => {
  const data = await res.json();
  if (res.status === 401) {
    localStorage.removeItem("adminToken");
    window.location.href = "/admin/login";
  }
  if (!res.ok) {
    const message =
      data.errors?.map((e) => e.msg).join(", ") ||
      data.message ||
      "Something went wrong";
    throw new Error(message);
  }
  return data;
};

// ── Auth APIs ─────────────────────────────────────────────────────────────────
export const loginAdmin = async (email, password) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return handleResponse(res);
};

export const verifyToken = async () => {
  const res = await fetch(`${BASE_URL}/auth/verify`, {
    method: "POST",
    headers: authHeaders(),
  });
  return handleResponse(res);
};

// ── Dentist APIs (public) ─────────────────────────────────────────────────────
export const fetchDentists = async (params = {}) => {
  const query = new URLSearchParams(
    Object.fromEntries(Object.entries(params).filter(([, v]) => v !== "" && v != null))
  ).toString();
  const res = await fetch(`${BASE_URL}/dentists${query ? "?" + query : ""}`);
  return handleResponse(res);
};

export const fetchDentistById = async (id) => {
  const res = await fetch(`${BASE_URL}/dentists/${id}`);
  return handleResponse(res);
};

export const addDentist = async (dentistData) => {
  const res = await fetch(`${BASE_URL}/dentists`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(dentistData),
  });
  return handleResponse(res);
};

// ── Appointment APIs ──────────────────────────────────────────────────────────
export const createAppointment = async (appointmentData) => {
  const res = await fetch(`${BASE_URL}/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(appointmentData),
  });
  return handleResponse(res);
};

export const fetchAppointments = async (params = {}) => {
  const query = new URLSearchParams(
    Object.fromEntries(Object.entries(params).filter(([, v]) => v !== "" && v != null))
  ).toString();
  const res = await fetch(`${BASE_URL}/appointments${query ? "?" + query : ""}`, {
    headers: authHeaders(),
  });
  return handleResponse(res);
};

export const updateAppointmentStatus = async (id, status) => {
  const res = await fetch(`${BASE_URL}/appointments/${id}/status`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify({ status }),
  });
  return handleResponse(res);
};

export const deleteAppointment = async (id) => {
  const res = await fetch(`${BASE_URL}/appointments/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  return handleResponse(res);
};