const express = require("express");

const router = express.Router();
const Complaint = require("../models/complaints");
const { checkAuth } = require("../middlewares/checkAuth");

router.post("/add", checkAuth, async (req, res) => {
  try {
    const newComplaint = await Complaint.create({
      userId: req.user._id,

      complaintType: "general",
      reason: req.body.reason,
      resources: req.body.resources || [],
      status: "pending",
      message: req.body.message,
    });
    res.status(201).json({
      message:
        "Complaint created successfully. You will receive a confirmation SMS shortly.",
      data: newComplaint,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/all", checkAuth, async (req, res) => {
  try {
    const complaints = await Complaint.find({ userId: req.user._id });
    res.status(200).json({ data: complaints });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/all-admin/:type", checkAuth, async (req, res) => {
  try {
    const { type } = req.params;
    if (type !== "resolved" && type !== "other") {
      return res.status(400).json({ message: "Invalid complaint type" });
    }

    const complaints = await Complaint.find({
      status: type === "resolved" ? "resolved" : { $ne: "resolved" },
    }).populate("userId");
    console.log(complaints);
    res.status(200).json({ data: complaints });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.put("/update/:id", checkAuth, async (req, res) => {
  try {
    console.log(req.body);
    const resources = req.body?.resources.map((resource) => ({
      cost: resource.cost,
      name: resource.name,
    }));
    const updatedComplaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
        resources: resources || [],
      },
      { new: true }
    );
    if (!updatedComplaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }
    res
      .status(200)
      .json({ message: "Complaint updated successfully", resolved: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/user/get", async (req, res) => {
  try {
    const complaints = await Complaint.find({ userId: req.user._id }).populate(
      "userId"
    );
    if (!complaints) {
      return res.status(404).json({ message: "Complaint not found" });
    }
    res.status(200).json({ data: complaints });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
