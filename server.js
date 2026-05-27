const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

// Add a basic route so the page doesn't just say "Cannot GET /"
app.get('/', (req, res) => {
  res.send('Server is running!');
});

// Pass a callback to app.listen to confirm the server started
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});