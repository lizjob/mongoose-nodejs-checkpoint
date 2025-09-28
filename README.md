# Perople Management REST API

A complete REST API built with Node.js, Express.js, and Mongoose for people management operations.

## 📁 Project Structure

```
project-root/
├── config/
│   └── .env                 # Environment variables
├── models/
│   └── Person.js             # Person schema and model
├── server.js               # Main server file with routes
├── db.js                   # Database connection setup
├── package.json            # Project dependencies
└── README.md              # Project documentation
```

## 🚀 Quick Start

### 1. Initialize the Project
```bash
npm init -y
```

### 2. Install Dependencies
```bash
npm install express mongoose dotenv
npm install -D nodemon
```

### 3. Environment Setup
- Create a `config` folder in your project root
- Add your `.env` file inside the config folder
- Update the MongoDB connection string in `.env` file:
  - For local MongoDB: `mongodb://localhost:27017/user_management_db`
  - For MongoDB Atlas: Replace with your Atlas connection string

### 4. Run the Server
```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

## 📋 API Endpoints

### Base URL
```

## 📝 Person Schema
The Person model includes the following fields:

```javascript
{
  name: String (required, max 50 chars)
  age: Number (optional, 1-120)
  favoriteFoods: [String] (optional)
  createdAt: Date (auto-generated)
  updatedAt: Date (auto-generated)
}
```

## ⚙️ Environment Variables

Create a `.env` file in the `config` folder with the following variables:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/user_management_db
NODE_ENV=development
```

## 🔧 Features

- ✅ Full CRUD operations (Create, Read, Update, Delete)
- ✅ Data validation with Mongoose schemas
- ✅ Error handling and meaningful error messages
- ✅ MongoDB integration (local and Atlas support)
- ✅ RESTful API design principles
- ✅ Environment-based configuration
- ✅ Comprehensive logging and debugging
- ✅ JSON response format with status codes

## 📚 Dependencies

- **express**: Web framework for Node.js
- **mongoose**: MongoDB object modeling tool
- **dotenv**: Environment variable loader

## 🐛 Error Handling

The API includes comprehensive error handling for:
- Validation errors
- Duplicate email addresses
- Invalid ObjectId formats
- Database connection errors
- 404 routes not found
- Server errors

## 🔗 Useful Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Postman](https://www.postman.com/)
- [Node.js dotenv](https://www.npmjs.com/package/dotenv)

## 📞 Support

If you encounter any issues or have questions about the API, please check the error messages in the response or server logs for detailed information.