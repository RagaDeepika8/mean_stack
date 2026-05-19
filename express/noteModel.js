const mongoose = require('mongoose');

// Reuse the same schema from Module C
const myNotesSchema = new mongoose.Schema(
  {
    notesID: {
      type: Number,
      required: true,
      unique: true
    },
    name: {
      type: String,
      required: true
    },
    data: {
      type: String,
      default: 'No data provided'
    },
  },
  {
    timestamps: true,
  }
);

// Create a Mongoose model called 'MyNotes'
const MyNotes = mongoose.model('MyNotes', myNotesSchema);

module.exports = MyNotes;
