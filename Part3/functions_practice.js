/******************************************************
🍵 FUNCTIONS & ARROW FUNCTIONS — TEA EXAMPLES IN JS
******************************************************/

/* 
🧠 1️⃣ FUNCTION BASICS:
Write a function named `makeTea` that takes one parameter, `typeOfTea`,
and returns a string like "Making green tea" when called with "green tea".
Store the result in a variable named `teaOrder`.
*/

function makeTea(typeOfTea) {
  // The function returns a string using template literals
  return `Making ${typeOfTea}`;
}

let teaOrder = makeTea("lemon tea"); // calling the function
console.log(teaOrder); // Output: Making lemon tea

/*
✅ EXPLANATION:
- `makeTea` is a normal function.
- It accepts one parameter (typeOfTea).
- It returns a string dynamically using backticks (`template literals`).
- The returned value is stored in `teaOrder`.
*/



/******************************************************
🧠 2️⃣ NESTED FUNCTIONS (FUNCTION INSIDE FUNCTION)
******************************************************/

/* 
Create a function named `orderTea` that takes one parameter `teaType`.
Inside it, create another function `confirmOrder` that returns
a message like "Order confirmed for chai".

Call `confirmOrder` inside `orderTea` and return its result.
*/

function orderTea(teaType) {
  // Inner function → only accessible inside `orderTea`
  function confirmOrder() {
    return `Order confirmed for ${teaType}`;
  }

  // Call inner function and return the result
  return confirmOrder();
}

let orderConfirmation = orderTea("chai");
console.log(orderConfirmation); // Output: Order confirmed for chai

/*
✅ EXPLANATION:
- The `confirmOrder` function is nested inside `orderTea`.
- The inner function forms a **closure**, meaning it can access `teaType`
  from the outer function.
- We call `confirmOrder()` inside `orderTea` and return its result.
*/



/******************************************************
🧠 3️⃣ ARROW FUNCTION EXAMPLE
******************************************************/

/*
Write an arrow function named `calculateTotal` that takes two parameters:
`price` and `quantity`. It should return the total cost.
Store the result in a variable named `totalCost`.
*/

// Arrow function — concise one-liner
const calculateTotal = (price, quantity) => price * quantity;

// Call the arrow function
let totalCost = calculateTotal(499, 2);
console.log("Total Cost:", totalCost); // Output: Total Cost: 998

/*
✅ EXPLANATION:
- Arrow functions are shorter versions of normal functions.
- Syntax: `const fn = (param1, param2) => expression`
- No need for `return` keyword when using a single-line expression.
*/



/******************************************************
🧠 4️⃣ PASSING FUNCTIONS AS ARGUMENTS (HIGHER-ORDER FUNCTIONS)
******************************************************/

/* 
Write a function named `processTeaOrder` that takes another function,
`makeTea`, as a parameter and calls it with the argument `"earl grey"`.
Return the result.
*/

// Step 1: Define a tea-making function
function makeTea(typeOfTea) {
  return `Making ${typeOfTea}`;
}

// Step 2: Define a function that receives another function
function processTeaOrder(teaFunction) {
  // Call the function passed as an argument
  return teaFunction("earl grey");
}

// Step 3: Pass `makeTea` as a callback
let order = processTeaOrder(makeTea);
console.log(order); // Output: Making earl grey

/*
✅ EXPLANATION:
- Functions in JS can be **passed as arguments** (they’re first-class citizens).
- `processTeaOrder` receives a function (`teaFunction`) and executes it.
- This is common in async operations, event handlers, and callbacks.
*/



/******************************************************
🧠 5️⃣ FUNCTION THAT RETURNS ANOTHER FUNCTION (CLOSURES)
******************************************************/

/* 
Write a function named `createTeaMaker` that returns another function.
The inner function should take one parameter `teaType` and return
a message like "Making green tea".

Store the returned function in `teaMaker` and call it with `"green tea"`.
*/

function createTeaMaker(name) {
  // Local variable (only exists inside createTeaMaker)
  let score = 100;

  // Return an inner function (closure)
  return function (teaType) {
    // Inner function still has access to `name` and `score`
    return `Making ${teaType} for ${name} (score: ${score})`;
  };
}

// `teaMaker` now holds the inner function
let teaMaker = createTeaMaker("Hitesh");

// Call the returned function
let result = teaMaker("green tea");
console.log(result); // Output: Making green tea for Hitesh (score: 100)

/*
✅ EXPLANATION:
- `createTeaMaker` returns another function.
- The inner function remembers variables from its outer scope → **closure**.
- Even after `createTeaMaker` finishes executing,
  `teaMaker` still has access to `name` and `score`.
- This is how closures maintain private data.
*/



/******************************************************
🎯 SUMMARY
******************************************************/

/*
1️⃣ Normal Function — Defined using `function` keyword, reusable code blocks.
2️⃣ Nested Function — Function inside another function (uses closure).
3️⃣ Arrow Function — Shorter syntax, often used for callbacks.
4️⃣ Higher-Order Function — Takes other functions as arguments or returns them.
5️⃣ Closure — Inner function remembers variables from the outer scope.
*/

console.log("\n✅ All tea examples executed successfully!");
