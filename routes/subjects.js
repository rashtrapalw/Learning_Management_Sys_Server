const express = require('express');
const router = express.Router();
const Subject = require('../models/Subject');
const { adminAuth } = require('../middleware/authMiddleware');

// create subject (admin)
router.post('/', adminAuth, async (req, res) => {
  const { name } = req.body;
  const s = await Subject.create({ name });
  res.json(s);
});

// get all subjects (public)
router.get('/', async (req, res) => {
  const subs = await Subject.find().sort({ createdAt: -1 });
  res.json(subs);
});

// update (admin)
router.put('/:id', adminAuth, async (req, res) => {
  const s = await Subject.findByIdAndUpdate(req.params.id, { name: req.body.name }, { new: true });
  res.json(s);
});

// delete (admin)
router.delete('/:id', adminAuth, async (req, res) => {
  await Subject.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
