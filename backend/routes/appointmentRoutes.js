const express = require("express");
const router = express.Router();
const { body, validationResult, query } = require("express-validator");
const Appointment = require("../models/Appointment");
const Dentist = require("../models/Dentist");

// ── POST /api/appointments ────────────────────────────────────────────────────
router.post(
  "/",
  [
    body("patientName").notEmpty().withMessage("Patient name is required").trim(),
    body("age")
      .isInt({ min: 1, max: 120 })
      .withMessage("Valid age required"),
    body("gender")
      .isIn(["Male", "Female", "Other"])
      .withMessage("Valid gender required"),
    body("appointmentDate")
      .isISO8601()
      .withMessage("Valid appointment date required")
      .custom((val) => {
        if (new Date(val) < new Date()) throw new Error("Appointment date must be in the future");
        return true;
      }),
    body("dentist").notEmpty().withMessage("Dentist ID is required"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    try {
      // Verify dentist exists
      const dentist = await Dentist.findById(req.body.dentist);
      if (!dentist) {
        return res.status(404).json({ success: false, message: "Dentist not found" });
      }

      const appointment = await Appointment.create(req.body);
      const populated = await appointment.populate("dentist", "name clinicName location");

      res.status(201).json({
        success: true,
        data: populated,
        message: "Appointment booked successfully!",
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
);

// ── GET /api/appointments ─────────────────────────────────────────────────────
router.get(
  "/",
  [
    query("status").optional().isIn(["Booked", "Completed", "Cancelled"]),
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
  ],
  async (req, res) => {
    try {
      const { status, page = 1, limit = 20 } = req.query;

      const filter = {};
      if (status) filter.status = status;

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const total = await Appointment.countDocuments(filter);
      const appointments = await Appointment.find(filter)
        .populate("dentist", "name clinicName location specialization")
        .sort({ appointmentDate: 1 })
        .skip(skip)
        .limit(parseInt(limit));

      res.json({
        success: true,
        data: appointments,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit)),
        },
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
);

// ── GET /api/appointments/:id ─────────────────────────────────────────────────
router.get("/:id", async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate(
      "dentist",
      "name clinicName location qualification"
    );
    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }
    res.json({ success: true, data: appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── PATCH /api/appointments/:id/status ───────────────────────────────────────
router.patch(
  "/:id/status",
  [body("status").isIn(["Booked", "Completed", "Cancelled"]).withMessage("Invalid status")],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    try {
      const appointment = await Appointment.findByIdAndUpdate(
        req.params.id,
        { status: req.body.status },
        { new: true }
      ).populate("dentist", "name clinicName");

      if (!appointment) {
        return res.status(404).json({ success: false, message: "Appointment not found" });
      }
      res.json({ success: true, data: appointment, message: "Status updated" });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
);

// ── DELETE /api/appointments/:id ──────────────────────────────────────────────
router.delete("/:id", async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }
    res.json({ success: true, message: "Appointment deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
