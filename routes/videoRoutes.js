// const express = require("express");
// const Video = require("../models/video");
// const auth = require("../middleware/authUser");

// const router = express.Router();

// // Add Video
// router.post("/add", auth, async (req, res) => {
//   const { topic, subject, videoLink } = req.body;

//   const newVideo = await Video.create({
//     topic,
//     subject,
//     videoLink,
//     uploadedBy: {
//       userId: req.user.userId,
//       name: req.user.name
//     }
//   });

//   res.json({ message: "Video added successfully", video: newVideo });
// });

// // Get All Videos (Public)
// router.get("/all", async (req, res) => {
//   const videos = await Video.find().sort({ createdAt: -1 });
//   res.json(videos);
// });

// // Delete Video
// router.delete("/:id", auth, async (req, res) => {
//   const video = await Video.findById(req.params.id);

//   if (!video) {
//     return res.status(404).json({ message: "Video not found" });
//   }

//   if (video.uploadedBy.userId.toString() !== req.user.userId) {
//     return res.status(401).json({ message: "Not allowed" });
//   }

//   await video.deleteOne();
//   res.json({ message: "Video deleted" });
// });

// module.exports = router;



const express = require("express");
const Video = require("../models/video");
const auth = require("../middleware/authUser");

const router = express.Router();

/* ================= ADD VIDEO ================= */
router.post("/add", auth, async (req, res) => {
  try {
    const { topic, subject, videoLink } = req.body;

    const newVideo = await Video.create({
      topic,
      subject,
      videoLink,
      uploadedBy: req.user.userId, // ✅ ONLY ObjectId
    });

    res.json({
      message: "Video added successfully",
      video: newVideo,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add video" });
  }
});

/* ================= GET ALL VIDEOS ================= */
router.get("/all", async (req, res) => {
  const videos = await Video.find()
    .populate("uploadedBy", "name email") // 👈 get user name
    .sort({ createdAt: -1 });

  res.json(videos);
});

/* ================= DELETE VIDEO ================= */
router.delete("/:id", auth, async (req, res) => {
  const video = await Video.findById(req.params.id);

  if (!video) {
    return res.status(404).json({ message: "Video not found" });
  }

  if (video.uploadedBy.toString() !== req.user.userId) {
    return res.status(401).json({ message: "Not allowed" });
  }

  await video.deleteOne();
  res.json({ message: "Video deleted" });
});

module.exports = router;
