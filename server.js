// Load environment variables from .env file
require('dotenv').config({ path: './config/.env' });

// Import required packages
const express = require('express');
const mongoose = require('mongoose');

// Import the User model
const User = require('./models/User');

// Create Express application instance
const app = express();

// Set port from environment variable or default to 5000
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON requests
app.use(express.json());

// Middleware to parse URL-encoded requests
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB database
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
};

// Initialize database connection
connectDB();

// Welcome route for API
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to User Management REST API',
    version: '1.0.0',
    endpoints: {
      'GET /users': 'Get all users',
      'POST /users': 'Create a new user',
      'PUT /users/:id': 'Update user by ID',
      'DELETE /users/:id': 'Delete user by ID'
    }
  });
});

// ===============================
// REST API ROUTES FOR USER CRUD
// ===============================

// GET: RETURN ALL USERS
app.get('/users', async (req, res) => {
  try {
    // Retrieve all users from database using mongoose find method
    const users = await User.find();
    
    // Return success response with all users
    res.status(200).json({
      success: true,
      count: users.length,
      message: 'Users retrieved successfully',
      data: users
    });
  } catch (error) {
    // Handle any errors that occur during database operation
    console.error('Error fetching users:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching users',
      error: error.message
    });
  }
});

// POST: ADD A NEW USER TO THE DATABASE
app.post('/users', async (req, res) => {
  try {
    // Extract user data from request body
    const { firstName, lastName, email, age, phone, address } = req.body;
    
    // Create new user instance using mongoose model
    const newUser = new User({
      firstName,
      lastName,
      email,
      age,
      phone,
      address
    });
    
    // Save the new user to database
    const savedUser = await newUser.save();
    
    // Return success response with created user data
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: savedUser
    });
  } catch (error) {
    // Handle validation errors and other database errors
    console.error('Error creating user:', error);
    
    if (error.name === 'ValidationError') {
      // Handle mongoose validation errors
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: validationErrors
      });
    }
    
    if (error.code === 11000) {
      // Handle duplicate email error
      return res.status(400).json({
        success: false,
        message: 'Email already exists. Please use a different email.',
        error: 'Duplicate email'
      });
    }
    
    // Handle other server errors
    res.status(500).json({
      success: false,
      message: 'Server error while creating user',
      error: error.message
    });
  }
});

// PUT: EDIT A USER BY ID
app.put('/users/:id', async (req, res) => {
  try {
    // Get user ID from request parameters
    const userId = req.params.id;
    
    // Extract updated user data from request body
    const updateData = req.body;
    
    // Find user by ID and update with new data using mongoose method
    // { new: true } returns the updated document
    // { runValidators: true } ensures validation rules are applied
    const updatedUser = await User.findByIdAndUpdate(
      userId, 
      updateData, 
      { 
        new: true, 
        runValidators: true 
      }
    );
    
    // Check if user exists
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found with the provided ID'
      });
    }
    
    // Return success response with updated user data
    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: updatedUser
    });
  } catch (error) {
    // Handle errors during update operation
    console.error('Error updating user:', error);
    
    if (error.name === 'ValidationError') {
      // Handle mongoose validation errors
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: validationErrors
      });
    }
    
    if (error.name === 'CastError') {
      // Handle invalid ObjectId format
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID format'
      });
    }
    
    if (error.code === 11000) {
      // Handle duplicate email error
      return res.status(400).json({
        success: false,
        message: 'Email already exists. Please use a different email.',
        error: 'Duplicate email'
      });
    }
    
    // Handle other server errors
    res.status(500).json({
      success: false,
      message: 'Server error while updating user',
      error: error.message
    });
  }
});

// DELETE: REMOVE A USER BY ID
app.delete('/users/:id', async (req, res) => {
  try {
    // Get user ID from request parameters
    const userId = req.params.id;
    
    // Find user by ID and remove using mongoose method
    const deletedUser = await User.findByIdAndDelete(userId);
    
    // Check if user exists
    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found with the provided ID'
      });
    }
    
    // Return success response confirming deletion
    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
      data: deletedUser
    });
  } catch (error) {
    // Handle errors during delete operation
    console.error('Error deleting user:', error);
    
    if (error.name === 'CastError') {
      // Handle invalid ObjectId format
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID format'
      });
    }
    
    // Handle other server errors
    res.status(500).json({
      success: false,
      message: 'Server error while deleting user',
      error: error.message
    });
  }
});

// Handle undefined routes (404 error)
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});

// Global error handler middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});

// Start the server and listen on specified port
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📱 API URL: http://localhost:${PORT}`);
  console.log(`🔗 Test your API endpoints using Postman or any HTTP client`);
});