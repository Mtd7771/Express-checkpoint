const express = require('express');
const timeCheck = require('./middleware/timeCheck');

const app = express();

// Set EJS as the template engine
app.set('view engine', 'ejs');
app.set('views', './views');

// Serve static files from the public directory
app.use(express.static('public'));

// Apply time check middleware to all routes
app.use(timeCheck);

// Routes
app.get('/', (req, res) => {
  res.render('home');
});

app.get('/services', (req, res) => {
  res.render('services');
});

app.get('/contact', (req, res) => {
  res.render('contact');
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
