const express = require("express");
const router = express.Router();
const { body, validationResult, query } = require("express-validator");
const Dentist = require("../models/Dentist");

// ── GET /api/dentists ─────────────────────────────────────────────────────────
// Fetch all active dentists with optional search & filter
router.get(
  "/",
  [
    query("search").optional().trim(),
    query("location").optional().trim(),
    query("specialization").optional().trim(),
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 50 }),
  ],
  async (req, res) => {
    try {
      const { search, location, specialization, page = 1, limit = 10 } = req.query;

      const filter = { isActive: true };

      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: "i" } },
          { clinicName: { $regex: search, $options: "i" } },
          { specialization: { $regex: search, $options: "i" } },
        ];
      }
      if (location) filter.location = { $regex: location, $options: "i" };
      if (specialization) filter.specialization = { $regex: specialization, $options: "i" };

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const total = await Dentist.countDocuments(filter);
      const dentists = await Dentist.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit));

      res.json({
        success: true,
        data: dentists,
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

// ── GET /api/dentists/:id ─────────────────────────────────────────────────────
router.get("/:id", async (req, res) => {
  try {
    const dentist = await Dentist.findById(req.params.id);
    if (!dentist) return res.status(404).json({ success: false, message: "Dentist not found" });
    res.json({ success: true, data: dentist });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/dentists ────────────────────────────────────────────────────────
router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Name is required").trim(),
    body("qualification").notEmpty().withMessage("Qualification is required").trim(),
    body("yearsOfExperience")
      .isInt({ min: 0 })
      .withMessage("Valid years of experience required"),
    body("clinicName").notEmpty().withMessage("Clinic name is required").trim(),
    body("address").notEmpty().withMessage("Address is required").trim(),
    body("location").notEmpty().withMessage("Location is required").trim(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    try {
      const dentist = await Dentist.create(req.body);
      res.status(201).json({ success: true, data: dentist, message: "Dentist added successfully" });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
);

// ── PUT /api/dentists/:id ─────────────────────────────────────────────────────
router.put("/:id", async (req, res) => {
  try {
    const dentist = await Dentist.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!dentist) return res.status(404).json({ success: false, message: "Dentist not found" });
    res.json({ success: true, data: dentist, message: "Dentist updated successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── DELETE /api/dentists/:id ──────────────────────────────────────────────────
router.delete("/:id", async (req, res) => {
  try {
    const dentist = await Dentist.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    if (!dentist) return res.status(404).json({ success: false, message: "Dentist not found" });
    res.json({ success: true, message: "Dentist removed successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
