const express = require('express');
const app = express();
const router = express.Router();

// Routes
router.get('/', (req, res) => res.send('User Home Page'));
router.get('/about', (req, res) => res.send('About Users'));
router.get('/profile/:username', (req, res) => 
  res.send(Profile of ${req.params.username})
);

// Use routes
app.use('/users', router);

// Root route
app.get('/', (req, res) => res.send('Main App'));

// Start server
app.listen(3000, () => console.log('Running on http://localhost:3000'));

/*
Output when accessing in browser or curl:

GET http://localhost:3000/             
→ "Main App"

GET http://localhost:3000/users/       
→ "User Home Page"

GET http://localhost:3000/users/about  
→ "About Users"

GET http://localhost:3000/users/profile/john 
→ "Profile of john"
*/