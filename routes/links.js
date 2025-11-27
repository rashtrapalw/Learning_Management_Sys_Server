const express = require('express');
const router = express.Router();
const Link = require('../models/Link');
const { adminAuth } = require('../middleware/authMiddleware');

// add link
router.post('/days/:dayId/links', adminAuth, async (req, res) => {
  const { type, title, url } = req.body;
  const l = await Link.create({ dayId: req.params.dayId, type, title, url });
  res.json(l);
});

// get links by day (public)
router.get('/days/:dayId/links', async (req, res) => {
  const links = await Link.find({ dayId: req.params.dayId }).sort({ createdAt: -1 });
  res.json(links);
});

// update link
router.put('/links/:linkId', adminAuth, async (req, res) => {
  const l = await Link.findByIdAndUpdate(req.params.linkId, req.body, { new: true });
  res.json(l);
});

// delete link
router.delete('/links/:linkId', adminAuth, async (req, res) => {
  await Link.findByIdAndDelete(req.params.linkId);
  res.json({ message: 'Deleted' });
});

module.exports = router;
