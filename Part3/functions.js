/******************************************************
⚙️ FUNCTIONS, ARROW FUNCTIONS & 'this' IN JAVASCRIPT
******************************************************/

/*
🧠 WHAT IS A FUNCTION?
A function is a reusable block of code designed to perform a specific task.
Functions help to avoid code repetition and improve readability.

📘 Basic Syntax:
function functionName(parameters) {
   // code to execute
   return someValue;
}
*/

/******************************************************
1️⃣ NORMAL (DECLARATION) FUNCTION
******************************************************/

// ✅ Example 1: Basic function
function greet() {
  console.log("Hello Akhil 👋");
}
greet(); // calling the function

/*
🟢 DEFINITION:
- Declared using the `function` keyword.
- Can be called before or after its definition (due to **hoisting**).
*/


// ✅ Example 2: Function with parameters
function addNumbers(a, b) {
  return a + b;
}
console.log("Sum:", addNumbers(10, 20)); // Output: 30


// ✅ Example 3: Function returning a value
function multiply(x, y) {
  return x * y;
}
let result = multiply(4, 5);
console.log("Product:", result); // Output: 20


// ✅ Example 4: Function with default parameter
function welcomeUser(name = "Guest") {
  console.log(`Welcome, ${name}!`);
}
welcomeUser("Akhil"); // Output: Welcome, Akhil!
welcomeUser();        // Output: Welcome, Guest!


/******************************************************
2️⃣ FUNCTION EXPRESSIONS
******************************************************/

/*
🧠 DEFINITION:
A function expression is when a function is stored in a variable.
It is **not hoisted**, so it must be defined before being called.
*/

const subtract = function(a, b) {
  return a - b;
};

console.log("Subtraction:", subtract(20, 5)); // Output: 15


/******************************************************
3️⃣ ARROW FUNCTIONS (Introduced in ES6)
******************************************************/

/*
🧠 DEFINITION:
Arrow functions provide a shorter syntax for writing functions.

📘 Syntax:
const functionName = (parameters) => { 
   // code 
};

🟢 Key Features:
✅ Shorter and cleaner syntax.
✅ Automatically binds `this` to the outer context.
❌ Cannot be used as constructors.
❌ No `arguments` object inside arrow functions.
*/

console.log("\n➡️ Example 1: Basic Arrow Function");
const sayHello = () => {
  console.log("Hello from Arrow Function!");
};
sayHello(); // Output: Hello from Arrow Function!


console.log("➡️ Example 2: Arrow Function with parameters");
const multiplyNums = (a, b) => a * b; // implicit return
console.log("Multiply:", multiplyNums(5, 3)); // Output: 15


console.log("➡️ Example 3: Arrow Function returning an object");
const getUser = (name, age) => ({ name: name, age: age });
console.log(getUser("Akhil", 25));
// Output: { name: "Akhil", age: 25 }


console.log("➡️ Example 4: Arrow Function with single parameter");
const square = num => num * num;
console.log("Square:", square(6)); // Output: 36


/******************************************************
4️⃣ DIFFERENCE BETWEEN NORMAL & ARROW FUNCTIONS
******************************************************/

/*
| Feature                  | Normal Function              | Arrow Function               |
|---------------------------|------------------------------|------------------------------|
| Syntax                    | Longer                       | Shorter                      |
| `this` binding            | Own `this` (dynamic)          | Inherits `this` (lexical)    |
| Can be used as constructor| ✅ Yes                        | ❌ No                        |
| Has 'arguments' object     | ✅ Yes                        | ❌ No                        |
| Hoisting                  | ✅ Yes                        | ❌ No                        |
*/

// ✅ Example comparing 'this' behavior

console.log("\n➡️ Example 5: 'this' in Normal vs Arrow Function");

const person1 = {
  name: "Akhil",
  regularFunction: function() {
    console.log("Regular Function:", this.name);
  },
  arrowFunction: () => {
    console.log("Arrow Function:", this.name);
  }
};

person1.regularFunction(); // Output: Regular Function: Akhil
person1.arrowFunction();   // Output: Arrow Function: undefined (or global value)

/*
🧠 WHY?
- In regular function → `this` refers to the object calling it (person1)
- In arrow function → `this` refers to its outer lexical scope (global/window)
*/


/******************************************************
5️⃣ 'this' KEYWORD IN JAVASCRIPT
******************************************************/

/*
🧠 DEFINITION:
`this` refers to the object that is currently executing the code.

The value of `this` depends on **where** and **how** the function is called,
NOT where it is defined.

📘 Examples of `this` in different contexts:
*/

console.log("\n➡️ Example 6: this in Global Scope");
console.log(this); // In browser → window | In Node.js → global object


console.log("➡️ Example 7: this inside an Object Method");
const user = {
  username: "Akhil",
  greet: function() {
    console.log(`Hello, ${this.username}`); // 'this' → user object
  }
};
user.greet(); // Output: Hello, Akhil


console.log("➡️ Example 8: this inside a Function (non-strict mode)");
function showThis() {
  console.log(this);
}
showThis(); // In browser → window | In strict mode → undefined


console.log("➡️ Example 9: this inside a Constructor Function");
function Car(brand, year) {
  this.brand = brand;
  this.year = year;
}
const car1 = new Car("BMW", 2024);
console.log(car1.brand); // Output: BMW


console.log("➡️ Example 10: this inside an Event Listener (browser only)");
/*
<button id="btn">Click Me</button>
document.getElementById("btn").addEventListener("click", function() {
   console.log(this); // refers to the button element
});
*/


/******************************************************
6️⃣ EXAMPLES OF CONTEXT & 'this'
******************************************************/

/*
🟢 CONTEXT = The value of 'this' at a given time.

It depends on how a function is called:
*/

console.log("\n➡️ Example 11: Context Example");
function showContext() {
  console.log("Context:", this);
}

// 1️⃣ Global call → 'this' refers to global object
showContext();

// 2️⃣ Object method call → 'this' refers to that object
const book = {
  title: "JS Mastery",
  display: showContext
};
book.display(); // 'this' → book object

// 3️⃣ Explicitly setting 'this' using call()
showContext.call({ custom: "MyCustomContext" });


/******************************************************
🧩 SUMMARY
******************************************************/

/*
✅ NORMAL FUNCTION
   - Has its own `this`
   - Hoisted
   - Can be used as constructor
   - Has arguments object

✅ ARROW FUNCTION
   - Shorter syntax
   - Lexically binds `this` from surrounding scope
   - Cannot be used as constructor
   - No `arguments` object
   - Not hoisted

✅ 'this' KEYWORD
   - Refers to the object that is executing the current function
   - Depends on how the function is called
   - In arrow functions → `this` = outer scope
   - In methods → `this` = object
   - In global → `this` = window/global
*/

console.log("\n✅ FUNCTIONS, ARROW FUNCTIONS & 'this' Explained Successfully!");
