const express = require('express');
const dotenv = require('dotenv');
const { connectDb } = require('./db');
const cdRoutes = require('./routes/cd.routes');

// Load environment variables.
dotenv.config();

// Initialize express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/cds', cdRoutes);

// Connect to MongoDB and start server
(async function () {
  await connectDb();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})();
