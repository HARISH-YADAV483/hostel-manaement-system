const express = require("express");
const router = express.Router();
const Record = require("../models/Record");
const Complaint = require("../models/Complaint");
const { isLoggedIn, isProAccess } = require("../middleware/auth");

// Add mess rebate entry
router.post("/add-entry", isLoggedIn, async (req, res) => {
  try {
    const { name, cntcnumber, rollnumber, place, startDate, endDate, totalDays } = req.body;
    const now = new Date();
    const uploadTime = now.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });

    await Record.create({
      name,
      rollnumber,
      cntcnumber,
      place,
      startDate,
      endDate,
      totalDays,
      uploadTime,
      email: req.session.user.email
    });

    res.json({ message: "Rebate entry added successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to add entry" });
  }
});

// Get all records (pro access)
router.get("/records", isProAccess, async (req, res) => {
  try {
    const records = await Record.find().lean();
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch records" });
  }
});

// Submit complaint
router.post("/send-complaint", isLoggedIn, async (req, res) => {
  try {
    const userEmail = req.session.user.email;
    const { complaint } = req.body;

    if (!complaint || complaint.trim().length === 0) {
      return res.status(400).json({ error: "Empty complaint" });
    }

    const now = new Date();
    const uploadTime = now.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });

    await Complaint.create({
      email: userEmail,
      complaintText: complaint.trim(),
      uploadTime
    });

    res.json({ message: "Complaint submitted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to submit complaint" });
  }
});

// Get all complaints (pro access)
router.get("/complaints", isProAccess, async (req, res) => {
  try {
    const complaints = await Complaint.find().lean();
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch complaints" });
  }
});

module.exports = router;
