const express = require("express");
const User = require("../models/user");
const { checkAdmin } = require("../middlewares/checkAdmin");
const { checkAuth } = require("../middlewares/checkAuth");

const router = express.Router();

router.get("/get/user-list", checkAdmin, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 25;
    const lastId = req.query.lastId;

    const query = lastId ? { _id: { $gt: lastId }, role: "user" } : {};

    const users = await User.find(query).sort({ _id: 1 }).limit(limit);

    if (!users.length) {
      return res.status(200).json({ data: [], hasMore: false });
    }

    res.status(200).json({
      data: users,
      lastId: users[users.length - 1]._id,
      hasMore: users.length === limit,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/delete/user/:id", checkAdmin, async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.put("/update/user/:id", checkAdmin, async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
