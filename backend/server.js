// backend/server.js
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const port = 3000;

// import routes
const authRoute = require('./routes/auth');

// connect to local MongoDB
const MONGO_URI = 'mongodb://127.0.0.1:27017/healthcare'; // IMPORTANT FIX

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve frontend static files
app.use(express.static(path.join(__dirname, "frontend")));
app.use(express.static(path.join(__dirname, '../frontend')));

// API routes
app.use('/api/auth', authRoute);

// fallback to index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
}); 


app.get('/api/auth/get-user/:uid', async (req, res) => {
  const { uid } = req.params;

  try {
    const user = await User.findOne({ uid });
    if (!user) return res.status(404).json({ error: "User not found" });

    res.json(user);
  } catch(err) {
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
