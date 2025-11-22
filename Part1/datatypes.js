/**************************************************
 * VAR vs LET
 **************************************************/

// 'var' and 'let' are both used to declare variables in JavaScript,
// but they behave differently in terms of scope and hoisting.

// Example:
var oldVariable = "I am var";
let newVariable = "I am let";

console.log(oldVariable); // Output: I am var
console.log(newVariable); // Output: I am let

/*
Definition & Differences:
---------------------------------------
1️⃣ var:
   - Function-scoped (visible throughout the function in which it is declared).
   - Can be re-declared and updated.
   - Gets "hoisted" (moved to top during compilation), so it can be used before declaration (not recommended).

2️⃣ let:
   - Block-scoped (only accessible within the { } block where it's declared).
   - Can be updated but NOT re-declared in the same scope.
   - Also hoisted, but not initialized until the line of declaration (safer).

✅ When to use:
   - Use 'let' for variables that will change (modern standard).
   - Avoid 'var' in new code — kept for legacy compatibility.
*/


/**************************************************
 * BASIC DATA TYPES IN JAVASCRIPT
 **************************************************/

// 1️⃣ NUMBER
// Used for both integers and floating-point values (no separate 'int' or 'float' types).
let age = 25;           // integer
let temperature = 36.5; // floating-point number
let bigNum = 1e6;       // scientific notation
console.log(age, temperature, bigNum);
// ✅ Use numbers for any arithmetic or mathematical operations.


// 2️⃣ STRING
// Represents a sequence of characters, enclosed in "", '', or backticks `` (template literals).
let name = "Akhil";
let greeting = 'Hello';
let message = `Hi, ${name}!`; // Template literal allows variable embedding
console.log(message);
// ✅ Use strings to store and manipulate text data.


// 3️⃣ BOOLEAN
// Represents only two values: true or false.
let isOnline = true;
let hasAccess = false;
console.log(isOnline, hasAccess);
// ✅ Used for logical conditions, flags, or control flow (if-else).


// 4️⃣ NULL
// Represents intentional absence of any object value.
let emptyValue = null;
console.log(emptyValue); // Output: null
// ✅ Use when a variable should have no value (e.g., reset or placeholder).


// 5️⃣ UNDEFINED
// A variable that has been declared but not assigned any value.
let notAssigned;
console.log(notAssigned); // Output: undefined
// ✅ Default state of a variable before assignment.


// 6️⃣ OBJECT (like a dictionary in Python)
// Stores key-value pairs — useful for structured data.
let person = {
  name: "Akhil",
  age: 25,
  city: "Jaipur"
};
console.log(person.name, person["city"]);
// ✅ Use objects to group related data and properties together.


// 7️⃣ ARRAY
// Ordered collection (list) of values — can store different data types.
let fruits = ["Apple", "Banana", "Mango"];
let mixedArray = [1, "Hello", true, null];
console.log(fruits[0], mixedArray[2]);
// ✅ Use arrays for storing lists or sequences of data.


// 8️⃣ SYMBOL (Advanced)
// Unique and immutable identifier, mainly used for object keys.
let id = Symbol("id");
let user = { [id]: 101, name: "John" };
console.log(user);
// ✅ Use symbols when you need unique property names that won't collide.


// 9️⃣ BIGINT (for very large integers beyond Number range)
let bigNumber = 1234567890123456789012345678901234567890n;
console.log(bigNumber);
// ✅ Use BigInt for high-precision integer calculations (e.g., cryptography, finance).


/**************************************************
 * SUMMARY TABLE (for quick reference)
 **************************************************/

/*
| Data Type  | Example                         | Description / Use Case |
|-------------|----------------------------------|-------------------------|
| Number      | 42, 3.14                         | Numeric values (int + float) |
| String      | "Hello", 'World', `Hi`           | Text data |
| Boolean     | true, false                      | Logical conditions |
| Null        | null                             | Intentional empty value |
| Undefined   | let x;                           | Uninitialized variable |
| Object      | {key: "value"}                   | Dictionary-like data |
| Array       | [1,2,3]                          | Ordered list of values |
| Symbol      | Symbol("id")                     | Unique identifier |
| BigInt      | 9007199254740991n                | Very large integers |
*/

console.log("\n✅ All data types demonstrated successfully!");
