# User Management REST API

A complete REST API built with Node.js, Express.js, and Mongoose for user management operations.

## 📁 Project Structure

```
project-root/
├── config/
│   └── .env                 # Environment variables
├── models/
│   └── User.js             # User schema and model
├── server.js               # Main server file with routes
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
http://localhost:5000
```

### Available Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API welcome message and documentation |
| GET | `/users` | Get all users |
| POST | `/users` | Create a new user |
| PUT | `/users/:id` | Update user by ID |
| DELETE | `/users/:id` | Delete user by ID |

## 📝 User Schema

The User model includes the following fields:

```javascript
{
  firstName: String (required, max 50 chars)
  lastName: String (required, max 50 chars)
  email: String (required, unique, validated)
  age: Number (optional, 1-120)
  phone: String (optional, validated format)
  address: String (optional, max 200 chars)
  createdAt: Date (auto-generated)
  updatedAt: Date (auto-generated)
}
```

## 🧪 Testing with Postman

### 1. GET All Users
```
GET http://localhost:5000/users
```

### 2. CREATE New User
```
POST http://localhost:5000/users
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "age": 25,
  "phone": "+1234567890",
  "address": "123 Main St, City, Country"
}
```

### 3. UPDATE User by ID
```
PUT http://localhost:5000/users/USER_ID_HERE
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Smith",
  "age": 30
}
```

### 4. DELETE User by ID
```
DELETE http://localhost:5000/users/USER_ID_HERE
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