const mongoose = require('mongoose');
const MyNotes = require('./noteModel');

// Connect to the same MongoDB database
mongoose.connect('mongodb://127.0.0.1:27017/myDB')
  .then(() => {
    console.log('MongoDB connected for testing model');

    // Create and save a new note
    const newNote = new MyNotes({
      notesID: 1,
      name: 'Sample Note',
      data: 'This is a test note'
    });

    return newNote.save();
  })
  .then((note) => {
    console.log('Note Saved:', note);
    mongoose.disconnect();
  })
  .catch((err) => {
    console.error('Error:', err);
  });
