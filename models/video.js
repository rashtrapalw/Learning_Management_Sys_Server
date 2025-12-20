// const mongoose = require("mongoose");

// const videoSchema = new mongoose.Schema({
//   topic: { type: String, required: true },
//   subject: { type: String, required: true },
//   videoLink: { type: String, required: true },

//   uploadedBy: {
//     userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//     name: String
//   }
// }, { timestamps: true });

// module.exports = mongoose.model("Video", videoSchema);

const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema(
  {
    topic: String,
    subject: String,
    videoLink: String,

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Video", videoSchema);
