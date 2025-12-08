// const express = require('express');
// const router = express.Router();
// const Day = require('../models/Day');
// const { adminAuth } = require('../middleware/authMiddleware');

// // add day under subject
// router.post('/:subjectId/days', adminAuth, async (req, res) => {
//   const { title, dayNumber } = req.body;
//   const d = await Day.create({ subjectId: req.params.subjectId, title, dayNumber });
//   res.json(d);
// });

// // GET /days/:dayId
// router.get('/days/:dayId', async (req, res) => {
//   const d = await Day.findById(req.params.dayId);
//   res.json(d);
// });


// // get days by subject (public)
// router.get('/:subjectId/days', async (req, res) => {
//   const days = await Day.find({ subjectId: req.params.subjectId }).sort({ dayNumber: 1, createdAt: 1 });
//   res.json(days);
// });

// // update day
// router.put('/days/:dayId', adminAuth, async (req, res) => {
//   const d = await Day.findByIdAndUpdate(req.params.dayId, req.body, { new: true });
//   res.json(d);
// });

// // delete day
// router.delete('/days/:dayId', adminAuth, async (req, res) => {
//   await Day.findByIdAndDelete(req.params.dayId);
//   res.json({ message: 'Deleted' });
// });

// module.exports = router;



const express = require('express');
const router = express.Router();
const Day = require('../models/Day');
const { adminAuth } = require('../middleware/authMiddleware');

// ADD DAY under subject
router.post('/:subjectId/days', adminAuth, async (req, res) => {
  const { title, dayNumber, recordingLink, notesLink } = req.body;

  const d = await Day.create({
    subjectId: req.params.subjectId,
    title,
    dayNumber,
    recordingLink: recordingLink || "",
    notesLink: notesLink || ""
  });

  res.json(d);
});

// GET day by ID
router.get('/days/:dayId', async (req, res) => {
  const d = await Day.findById(req.params.dayId);
  res.json(d);
});

// GET all days of a subject
router.get('/:subjectId/days', async (req, res) => {
  const days = await Day.find({ subjectId: req.params.subjectId })
    .sort({ dayNumber: 1 });

  res.json(days);
});

// UPDATE day (title, number, links)
router.put('/days/:dayId', adminAuth, async (req, res) => {
  const { title, dayNumber, recordingLink, notesLink } = req.body;

  const d = await Day.findByIdAndUpdate(
    req.params.dayId,
    { title, dayNumber, recordingLink, notesLink },
    { new: true }
  );

  res.json(d);
});

// DELETE day
router.delete('/days/:dayId', adminAuth, async (req, res) => {
  await Day.findByIdAndDelete(req.params.dayId);
  res.json({ message: 'Deleted' });
});

module.exports = router;
