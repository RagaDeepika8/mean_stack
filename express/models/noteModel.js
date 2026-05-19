const mongoose = require('mongoose');

// Define the schema for notes
const myNotesSchema = new mongoose.Schema(
  {
    notesID: {
      type: Number,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    data: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt
  }
);

// Create the model from the schema
const Note = mongoose.model('Note', myNotesSchema);

module.exports = Note;
