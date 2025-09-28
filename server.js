// MongoDB and Mongoose Implementation
// This file contains all the required database operations as per the checkpoint instructions

// Import required dependencies
const Person = require('./models/Person');
require('./db');
require('dotenv').config();

// 1. Create and Save a Record of a Model
// Function to create and save a single person document
const createAndSavePerson = (done) => {
  // Create a new person instance using the constructor
  const person = new Person({
    name: "John Doe",
    age: 25,
    favoriteFoods: ["pizza", "sushi", "tacos"]
  });

  // Save the person document to the database
  person.save(function(err, data) {
    if (err) return done(err);
    done(null, data); // Pass the saved document to the callback
  });
};

// 2. Create Many Records with model.create()
// Function to create multiple people at once using an array
const createManyPeople = (arrayOfPeople, done) => {
  // Use Model.create() to save multiple documents at once
  Person.create(arrayOfPeople, function(err, people) {
    if (err) return done(err);
    done(null, people); // Return the array of created documents
  });
};

// 3. Use model.find() to Search Your Database
// Function to find all people with a specific name
const findPeopleByName = (personName, done) => {
  // Find all documents where name matches the given parameter
  Person.find({ name: personName }, function(err, personFound) {
    if (err) return done(err);
    done(null, personFound); // Return array of matching documents
  });
};

// 4. Use model.findOne() to Return a Single Matching Document
// Function to find one person who has a specific food in favorites
const findOneByFood = (food, done) => {
  // Find one person whose favoriteFoods array contains the specified food
  Person.findOne({ favoriteFoods: food }, function(err, data) {
    if (err) return done(err);
    done(null, data); // Return the first matching document
  });
};

// 5. Use model.findById() to Search Your Database By _id
// Function to find a person by their unique MongoDB _id
const findPersonById = (personId, done) => {
  // Find document by its unique _id field
  Person.findById(personId, function(err, data) {
    if (err) return done(err);
    done(null, data); // Return the document with matching _id
  });
};

// 6. Perform Classic Updates by Running Find, Edit, then Save
// Function to find a person by ID, add "hamburger" to favorites, then save
const findEditThenSave = (personId, done) => {
  // First find the person by ID
  Person.findById(personId, function(err, person) {
    if (err) return done(err);
    
    // Add "hamburger" to the favoriteFoods array
    person.favoriteFoods.push("hamburger");
    
    // Mark the field as modified (important for Mixed types)
    person.markModified('favoriteFoods');
    
    // Save the updated document
    person.save(function(err, updatedPerson) {
      if (err) return done(err);
      done(null, updatedPerson); // Return the updated document
    });
  });
};

// 7. Perform New Updates on a Document Using model.findOneAndUpdate()
// Function to find person by name and update their age to 20
const findAndUpdate = (personName, done) => {
  // Find person by name and update age field
  Person.findOneAndUpdate(
    { name: personName }, // Search criteria
    { age: 20 }, // Update operation
    { new: true }, // Return updated document instead of original
    function(err, updatedDoc) {
      if (err) return done(err);
      done(null, updatedDoc); // Return the updated document
    }
  );
};

// 8. Delete One Document Using model.findByIdAndRemove
// Function to delete a person by their _id
const removeById = (personId, done) => {
  // Remove document by _id and return the removed document
  Person.findByIdAndRemove(personId, function(err, removedDoc) {
    if (err) return done(err);
    done(null, removedDoc); // Return the removed document
  });
};

// 9. Delete Many Documents with model.remove()
// Function to delete all people named "Mary"
const removeManyPeople = (done) => {
  // Remove all documents where name equals "Mary"
  Person.remove({ name: "Mary" }, function(err, result) {
    if (err) return done(err);
    done(null, result); // Return operation result object
  });
};

// 10. Chain Search Query Helpers to Narrow Search Results
// Function to find people who like burritos with chained query operations
const queryChain = (done) => {
  // Chain multiple query operations together
  Person.find({ favoriteFoods: "burritos" }) // Find people who like burritos
    .sort({ name: 1 }) // Sort by name in ascending order
    .limit(2) // Limit results to 2 documents
    .select('-age') // Hide the age field (exclude it)
    .exec(function(err, data) { // Execute the chained query
      if (err) return done(err);
      done(null, data); // Return the filtered and sorted results
    });
};

// Export all functions for testing and use in other modules
module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};

// Example usage and testing (uncomment to run)
/*
// Example data for testing createManyPeople function
const arrayOfPeople = [
  { name: "Alice Johnson", age: 28, favoriteFoods: ["burritos", "salad"] },
  { name: "Bob Smith", age: 32, favoriteFoods: ["pizza", "burritos"] },
  { name: "Mary Wilson", age: 24, favoriteFoods: ["pasta", "ice cream"] },
  { name: "Mary Davis", age: 30, favoriteFoods: ["sushi", "chocolate"] }
];

// Test the createManyPeople function
createManyPeople(arrayOfPeople, (err, data) => {
  if (err) console.log("Error:", err);
  else console.log("Created people:", data);
});
*/

// 11. Close the Mongoose connection when done (optional)
// mongoose.connection.close();