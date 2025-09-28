// Define the Person Schema with required fields and validators
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true // Name is required as per instructions
  },
  age: {
    type: Number,
    default: 0 // Setting a default value
  },
  favoriteFoods: {
    type: [String], // Array of strings as specified
    default: []
  }
});

// Create the Person model from the schema
const Person = mongoose.model('Person', personSchema);