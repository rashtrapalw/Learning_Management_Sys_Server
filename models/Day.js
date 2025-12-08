// const mongoose = require('mongoose');

// const daySchema = new mongoose.Schema({
//   subjectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
//   title: { type: String, required: true },
//   dayNumber: { type: Number } // optional
// }, { timestamps: true });

// module.exports = mongoose.model('Day', daySchema);



const mongoose = require('mongoose');

const daySchema = new mongoose.Schema({
  subjectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
  title: String,
  dayNumber: Number,
  recordingLink: String,
  notesLink: String
}, { timestamps: true });

module.exports = mongoose.model('Day', daySchema);

