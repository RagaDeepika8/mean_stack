// const express = require('express');
// const app = express();

// const route = require('./routes/route');
// app.use('/', route);

// const port = process.env.PORT || 3000;
// app.listen(port, () => {
//   console.log(`AdventureTrails app running on port ${port}...`);
// });

// const express = require('express');
// const app = express();
// const morgan = require('morgan');
// const fs = require('fs');
// const path = require('path');

// // Logging setup
// const logStream = fs.createWriteStream(path.join(__dirname, 'access.log'), { flags: 'a' });
// app.use(morgan('combined', { stream: logStream }));

// app.use(express.json()); // important for JSON body parsing

// // POST /submit route
// app.post('/submit', (req, res) => {
//   const { title, content } = req.body;
//   if (!title || !content) {
//     return res.status(400).json({ status: 'fail', message: 'Title and content are required' });
//   }
//   // Simulate saving the note
//   res.status(200).json({ status: 'success', message: 'Note saved successfully' });
// });

// // Fallback for undefined routes
// app.use((req, res) => {
//   res.status(404).json({ status: 'fail', message: 'invalid path' });
// });

// const PORT = 3000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/IntellectNotes', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('MongoDB connected successfully');
})
.catch((err) => {
  console.error('MongoDB connection error:', err);
});
