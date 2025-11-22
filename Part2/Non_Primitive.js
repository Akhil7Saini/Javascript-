/**************************************************
 * 🧩 OBJECTS & ARRAYS IN JAVASCRIPT (Detailed + Simple)
 **************************************************/

/*
📘 Before we start:
Objects and Arrays are **non-primitive (reference) types** in JavaScript.
Unlike primitive types (like strings or numbers), they can store **multiple values**
and are **mutable** (can be changed even when declared with const).
*/


/**************************************************
 * 1️⃣ OBJECTS IN JAVASCRIPT
 **************************************************/

/*
📘 DEFINITION:
An Object is a collection of key-value pairs.
Each key (called a property) is a string (or Symbol),
and each value can be of any data type (even another object or function).

💡 Think of an object like a "real-world entity" — it stores related information together.
*/

console.log("🧠 OBJECTS EXAMPLES\n");

// ✅ Creating an object
let person = {
  name: "Akhil",
  age: 25,
  city: "Jaipur",
  isEmployed: true
};

// Accessing object properties
console.log("Name:", person.name); // Dot notation
console.log("City:", person["city"]); // Bracket notation (used when key has spaces or variables)

// Adding new property
person.country = "India";

// Updating a property
person.age = 26;

// Deleting a property
delete person.isEmployed;

console.log("\nUpdated Person Object:", person);

/*
✅ Why use objects?
- To group related data together (e.g. person, car, student)
- To make code organized and readable
*/


/**************************************************
 * 2️⃣ OBJECT METHODS & NESTED OBJECTS
 **************************************************/

let student = {
  name: "Riya",
  marks: {
    math: 90,
    science: 85,
  },
  greet: function () {
    console.log(`Hello, my name is ${this.name}!`);
  },
};

console.log("\n🎓 STUDENT OBJECT EXAMPLES:");
student.greet(); // Method inside object
console.log("Math Marks:", student.marks.math); // Access nested value

/*
✅ Common Object Methods:
- Object.keys(obj) → returns array of keys
- Object.values(obj) → returns array of values
- Object.entries(obj) → returns array of [key, value] pairs
*/

console.log("\nObject.keys:", Object.keys(student));
console.log("Object.values:", Object.values(student));
console.log("Object.entries:", Object.entries(student));


/**************************************************
 * 3️⃣ const with OBJECTS
 **************************************************/

/*
📘 Important:
When we declare an object with 'const', we cannot reassign the variable,
BUT we can still modify its contents (add, change, delete properties).
*/

const car = {
  brand: "Toyota",
  model: "Innova",
  year: 2022,
};

console.log("\n🚗 CONST OBJECT Example (Before change):", car);

// ✅ Allowed: modifying properties
car.year = 2023;
car.color = "Silver"; // adding new property
delete car.model; // removing a property

console.log("🚗 CONST OBJECT Example (After change):", car);

// ❌ Not allowed: reassigning the whole object
// car = { brand: "Honda" }; // ❌ TypeError


/**************************************************
 * 4️⃣ ARRAYS IN JAVASCRIPT
 **************************************************/

/*
📘 DEFINITION:
An Array is an ordered collection of values (elements).
It can hold multiple data types — strings, numbers, booleans, objects, or even other arrays.
*/

console.log("\n📋 ARRAYS EXAMPLES\n");

// ✅ Creating arrays
let fruits = ["Apple", "Banana", "Cherry"];
let mixedArray = [10, "Akhil", true, { city: "Shimla" }];

// Accessing array elements
console.log("First fruit:", fruits[0]);
console.log("Last fruit:", fruits[fruits.length - 1]);
console.log("Mixed Array:", mixedArray);

// Adding and removing elements
fruits.push("Mango"); // add at end
fruits.unshift("Orange"); // add at start
console.log("\nAfter adding:", fruits);

fruits.pop(); // remove last
fruits.shift(); // remove first
console.log("After removing:", fruits);

// Updating element
fruits[1] = "Grapes";
console.log("After updating:", fruits);

/*
✅ Array indexing starts from 0
✅ Arrays are useful for lists, collections, loops, and data manipulation
*/


/**************************************************
 * 5️⃣ ARRAY METHODS
 **************************************************/

let numbers = [1, 2, 3, 4, 5];

console.log("\n🔢 ARRAY METHODS:");

// map() → create a new array by applying a function
let doubled = numbers.map(num => num * 2);
console.log("map():", doubled);

// filter() → returns elements that match condition
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("filter():", evenNumbers);

// reduce() → accumulates values
let sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("reduce():", sum);

// forEach() → runs function on each element
console.log("forEach():");
numbers.forEach(num => console.log("Number:", num));

// includes() → checks if a value exists
console.log("includes(3):", numbers.includes(3));


/**************************************************
 * 6️⃣ const with ARRAYS
 **************************************************/

/*
📘 Like objects, arrays declared with const cannot be reassigned,
but we can still modify their contents (add/remove elements).
*/

const colors = ["Red", "Green", "Blue"];
console.log("\n🎨 CONST ARRAY Example (Before change):", colors);

// ✅ Modifying contents is allowed
colors.push("Yellow");
colors[0] = "Orange";
console.log("🎨 After change:", colors);

// ❌ Not allowed: reassigning array
// colors = ["Black", "White"]; // ❌ TypeError


/**************************************************
 * ✅ SUMMARY
 **************************************************/

/*
📘 OBJECTS:
- Store data as key-value pairs
- Created using {} or new Object()
- Useful for representing real-world entities

📘 ARRAYS:
- Store ordered lists of values
- Created using [] or new Array()
- Useful for collections, loops, and transformations

📘 CONST behavior:
- const prevents reassignment, not modification
  (You can change internal data but not reassign the variable)
*/

console.log("\n✅ Objects and Arrays Explained Successfully!");
