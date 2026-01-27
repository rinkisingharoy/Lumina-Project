// routes/notes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const auth = require('../middleware/auth');
const Note = require('../models/Note');

// Multer disk storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// @route POST /api/notes
// @desc Create a note (optional files)
// @access Private
router.post('/', auth, upload.array('files', 5), async (req, res) => {
  try {
    const { title, content } = req.body;
    const files = (req.files || []).map(f => ({
      filename: f.filename,
      originalname: f.originalname,
      mimetype: f.mimetype,
      size: f.size,
      url: `/uploads/${f.filename}`
    }));

    const note = new Note({
      user: req.user.id,
      title,
      content,
      files
    });

    await note.save();
    res.json(note);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route GET /api/notes
// @desc Get all notes of logged in user
// @access Private
router.get('/', auth, async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route GET /api/notes/:id
// @desc Get single note (if owner)
// @access Private
router.get('/:id', auth, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    if (note.user.toString() !== req.user.id) return res.status(403).json({ message: 'Not authorized' });
    res.json(note);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route PUT /api/notes/:id
// @desc Update a note (files not handled here; you can implement file add/remove later)
// @access Private
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, content } = req.body;
    let note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    if (note.user.toString() !== req.user.id) return res.status(403).json({ message: 'Not authorized' });

    note.title = title !== undefined ? title : note.title;
    note.content = content !== undefined ? content : note.content;
    note.updatedAt = Date.now();

    await note.save();
    res.json(note);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route DELETE /api/notes/:id
// @desc Delete a note and its files
// @access Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    if (note.user.toString() !== req.user.id) return res.status(403).json({ message: 'Not authorized' });

    // remove files from disk
    if (note.files && note.files.length) {
      for (const f of note.files) {
        const filepath = path.join(__dirname, '..', 'uploads', f.filename);
        if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
      }
    }

    await note.remove();
    res.json({ message: 'Note removed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
