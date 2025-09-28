const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB Atlas database
// The MONGO_URI should be stored in your .env file
const uri = process.env.MONGO_URI;

mongoose.connect(uri)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));