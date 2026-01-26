const express = require('express');
const app = express();

// Middleware
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));


// Routers
const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);


const chatRoutes = require('./routes/chat');
app.use('/api/chat', chatRoutes);


const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/chat')
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('Connection error:', err));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});