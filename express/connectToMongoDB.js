// Import Mongoose library
const mongoose = require('mongoose');

// Connect to MongoDB 'myDB' database using IPv4
mongoose.connect('mongodb://127.0.0.1:27017/myDB')
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.error('Connection error:', err));

// Define a schema for storing notes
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
    timestamps: true, // Shortcut for { createdAt: true, updatedAt: true }
  }
);

// Export schema if needed in other files
module.exports = myNotesSchema;
