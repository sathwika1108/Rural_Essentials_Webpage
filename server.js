const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables early!
dotenv.config();

// Import DB connection function
const connectDB = require('./config/db');

// Import route handlers
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const serviceRoutes = require('./routes/services');
const newsRoutes = require('./routes/news');
const contactRoutes = require('./routes/contact');
const bookingRoutes = require('./routes/booking');

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Health check route (root)
app.get('/', (req, res) => {
  res.send('Backend server is running!');
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/bookings', bookingRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});
