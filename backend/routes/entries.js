const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { check, validationResult } = require('express-validator');
const Entry = require('../models/Entry');

// create entry
router.post('/', [auth, check('title').notEmpty(), check('body').notEmpty()], async (req, res) => {
  const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { title, body, mood, tags } = req.body;
    const entry = new Entry({ user: req.user.id, title, body, mood, tags });
    await entry.save();
    res.json(entry);
  } catch (err) { console.error(err); res.status(500).send('Server error'); }
});

// get all entries for user
router.get('/', auth, async (req, res) => {
  try {
    const entries = await Entry.find({ user: req.user.id }).sort({ date: -1 });
    res.json(entries);
  } catch (err) { console.error(err); res.status(500).send('Server error'); }
});

// get single entry
router.get('/:id', auth, async (req, res) => {
  try {
    const entry = await Entry.findById(req.params.id);
    if (!entry || entry.user.toString() !== req.user.id) return res.status(404).json({ msg: 'Entry not found' });
    res.json(entry);
  } catch (err) { console.error(err); res.status(500).send('Server error'); }
});

// update entry
router.put('/:id', auth, async (req, res) => {
  try {
    const entry = await Entry.findById(req.params.id);
    if (!entry || entry.user.toString() !== req.user.id) return res.status(404).json({ msg: 'Entry not found' });

    const { title, body, mood, tags } = req.body;
    entry.title = title ?? entry.title;
    entry.body = body ?? entry.body;
    entry.mood = mood ?? entry.mood;
    entry.tags = tags ?? entry.tags;
    await entry.save();
    res.json(entry);
  } catch (err) { console.error(err); res.status(500).send('Server error'); }
});

// delete entry
router.delete('/:id', auth, async (req, res) => {
  try {
    const entry = await Entry.findById(req.params.id);
    if (!entry || entry.user.toString() !== req.user.id) return res.status(404).json({ msg: 'Entry not found' });
    await entry.remove();
    res.json({ msg: 'Entry removed' });
  } catch (err) { console.error(err); res.status(500).send('Server error'); }
});

module.exports = router;
