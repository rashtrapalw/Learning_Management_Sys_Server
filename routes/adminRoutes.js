const express = require("express");
const User = require("../models/user");
const Video = require("../models/video");
const { adminAuth } = require("../middleware/authMiddleware");

const router = express.Router();

// Dashboard stats
router.get("/stats", adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalVideos = await Video.countDocuments();

    res.json({ totalUsers, totalVideos });
  } catch (err) {
    res.status(500).json({ message: "Failed to load stats" });
  }
});

// Get all users
router.get("/users", adminAuth, async (req, res) => {
  const users = await User.find({ role: "user" }).select("-password");
  res.json(users);
});

// Delete user
router.delete("/user/:id", adminAuth, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  await Video.deleteMany({ uploadedBy: req.params.id });

  res.json({ message: "User deleted successfully" });
});

module.exports = router;



// GET all users with video count
router.get("/usersvideo", adminAuth, async (req, res) => {
  try {
    const users = await User.find({ role: "user" }).select("-password");

    // For each user, count videos
    const usersWithVideoCount = await Promise.all(
      users.map(async (u) => {
        const videoCount = await Video.countDocuments({
          uploadedBy: u._id,
        });

        return {
          _id: u._id,
          name: u.name,
          email: u.email,
          totalVideos: videoCount,
        };
      })
    );

    res.json(usersWithVideoCount);
  } catch (err) {
    res.status(500).json({ message: "Failed to load users" });
  }
});

module.exports = router;