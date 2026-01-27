// models/Note.js
const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  content: { type: String },
  files: [
    {
      filename: String,
      originalname: String,
      mimetype: String,
      size: Number,
      url: String // path to access uploaded file, e.g. /uploads/...
    }
  ],
  sharedWith: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // optional sharing
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Note', noteSchema);
