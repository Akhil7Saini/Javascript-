/******************************************************
🔁 ALL LOOPS IN JAVASCRIPT (Detailed Explanation + Examples)
******************************************************/

/*
🟢 WHAT IS A LOOP?
A loop is used to repeat a block of code multiple times until a condition is false.
Loops help in reducing code repetition.

📘 Main Types of Loops:
1️⃣ for loop
2️⃣ while loop
3️⃣ do...while loop
4️⃣ for...of loop
5️⃣ for...in loop
6️⃣ forEach() method (array specific)
*/


/******************************************************
1️⃣ FOR LOOP
******************************************************/

/*
🧠 DEFINITION:
The 'for' loop runs a block of code a specific number of times.
It has three parts:
 1. Initialization → runs once before the loop starts.
 2. Condition → loop runs as long as this is true.
 3. Increment/Decrement → updates the loop counter after each iteration.

📘 Syntax:
for (initialization; condition; increment/decrement) {
   // code to execute
}
*/

console.log("➡️ Example 1: Basic for loop");
for (let i = 1; i <= 5; i++) {
  console.log("Count:", i);
}
/*
Output:
Count: 1
Count: 2
Count: 3
Count: 4
Count: 5
*/

console.log("➡️ Example 2: Looping through an array");
let teas = ["green tea", "black tea", "oolong tea"];
for (let i = 0; i < teas.length; i++) {
  console.log(`Tea #${i + 1}: ${teas[i]}`);
}


/******************************************************
2️⃣ WHILE LOOP
******************************************************/

console.log("➡️ Example 3: While loop");
let cups = 1;
while (cups <= 3) {
  console.log(`Drinking cup number: ${cups}`);
  cups++;
}

/*
🟡 Use Case:
Use while loop when the number of iterations is NOT known in advance,
and you want to keep looping until a certain condition becomes false.
*/


/******************************************************
3️⃣ DO...WHILE LOOP
******************************************************/

console.log("➡️ Example 4: Do...while loop");
let score = 0;
do {
  console.log("You played the game!");
  score++;
} while (score < 3);

console.log("➡️ Example 5: Do...while always runs at least once");
let num = 10;
do {
  console.log("This runs once even though num > 5");
} while (num < 5);


/******************************************************
4️⃣ FOR...OF LOOP
******************************************************/

console.log("➡️ Example 6: For...of with arrays");
let cities = ["Jaipur", "Delhi", "Mumbai"];
for (const city of cities) {
  console.log(`City: ${city}`);
}

console.log("➡️ Example 7: For...of with strings");
let word = "TEA";
for (const letter of word) {
  console.log(letter);
}
/*
Output:
T
E
A
*/


/******************************************************
5️⃣ FOR...IN LOOP
******************************************************/

console.log("➡️ Example 8: For...in with objects");
const person = { name: "Akhil", city: "Jaipur", age: 25 };
for (const key in person) {
  console.log(`${key}: ${person[key]}`);
}
/*
Output:
name: Akhil
city: Jaipur
age: 25
*/

console.log("➡️ Example 9: For...in with arrays (shows index numbers)");
let numbers = [10, 20, 30];
for (const index in numbers) {
  console.log(`Index: ${index}, Value: ${numbers[index]}`);
}


/******************************************************
6️⃣ forEach() METHOD
******************************************************/

console.log("➡️ Example 10: Basic forEach loop");
let drinks = ["tea", "coffee", "juice"];
drinks.forEach((drink, index) => {
  console.log(`${index + 1}. ${drink}`);
});

console.log("➡️ Example 11: forEach with conditional logic");
let marks = [85, 40, 72, 90];
marks.forEach((mark) => {
  if (mark >= 50) {
    console.log(`${mark} ✅ Passed`);
  } else {
    console.log(`${mark} ❌ Failed`);
  }
});


/******************************************************
7️⃣ LOOP CONTROL STATEMENTS
******************************************************/

console.log("➡️ Example 12: Using break");
for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    console.log("Loop stopped at:", i);
    break; // stop loop when i = 5
  }
  console.log("Number:", i);
}

console.log("➡️ Example 13: Using continue");
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue; // skip iteration when i = 3
  }
  console.log("Value:", i);
}


/******************************************************
8️⃣ DIFFERENCE BETWEEN ALL 'FOR' LOOPS
******************************************************/

/*
📘 There are 4 main types of for loops:
1️⃣ for loop
2️⃣ for...of loop
3️⃣ for...in loop
4️⃣ forEach() method

Below are their key differences 👇
*/

console.log("\n➡️ Difference between all 'for' loops:\n");

/*
🟩 1. for loop
- Traditional loop (with counter)
- Works for arrays, strings, or numbers
- Gives full control over index & iteration
*/
let fruits = ["Apple", "Banana", "Cherry"];
for (let i = 0; i < fruits.length; i++) {
  console.log(`for loop → Index: ${i}, Value: ${fruits[i]}`);
}

/*
🟨 2. for...of loop
- Used for iterable objects (arrays, strings)
- Directly gives VALUE (not index)
*/
for (const fruit of fruits) {
  console.log(`for...of loop → Value: ${fruit}`);
}

/*
🟦 3. for...in loop
- Used for objects (or arrays if you want indexes)
- Gives KEYS or PROPERTY NAMES (not values directly)
*/
const car = { brand: "BMW", model: "X5", year: 2024 };
for (const key in car) {
  console.log(`for...in loop → Key: ${key}, Value: ${car[key]}`);
}

/*
🟪 4. forEach() loop
- Used for arrays only
- Cleaner syntax (no counter)
- Executes a function for each element
- Cannot use break or continue inside it
*/
fruits.forEach((fruit, index) => {
  console.log(`forEach → Index: ${index}, Value: ${fruit}`);
});

/*
🧠 SUMMARY TABLE:

| Loop Type    | Works On      | Returns          | Can use break/continue | Use Case |
|---------------|---------------|------------------|-------------------------|-----------|
| for           | Arrays, strings, numbers | Index + Value | ✅ Yes | When you need index control |
| for...of      | Arrays, strings, sets     | Value only     | ✅ Yes | When you just need values |
| for...in      | Objects, arrays (keys)    | Key / Property | ✅ Yes | When iterating object keys |
| forEach()     | Arrays only               | Value + Index  | ❌ No  | When writing clean array loops |
*/


/******************************************************
🧠 WHEN TO USE WHICH LOOP?
******************************************************/

console.log("\n✅ LOOP SELECTION GUIDE:");
console.log(`
✅ for loop → When you know how many times to iterate (e.g., 1 to 10)
✅ while loop → When the number of iterations depends on a condition
✅ do...while → When code should run at least once
✅ for...of → When you need values from iterable (arrays, strings)
✅ for...in → When you want property names from objects
✅ forEach() → Clean & readable array iteration (no control flow needed)
`);

console.log("\n✅ All loop types explained successfully!");
