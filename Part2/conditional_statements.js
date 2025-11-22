/**************************************************
 * 🧠 CONDITIONAL STATEMENTS IN JAVASCRIPT
 **************************************************/

/*
📘 DEFINITION:
Conditional statements let us control the flow of code — 
we can execute different blocks depending on whether conditions are TRUE or FALSE.

Main types:
1️⃣ if statement
2️⃣ if...else
3️⃣ if...else if...else
4️⃣ switch statement
5️⃣ ternary operator (? :)
*/


/**************************************************
 * 1️⃣ THE if STATEMENT
 **************************************************/

console.log("➡️ Example 1: Basic if Statement");

let age = 20;

if (age >= 18) {
  console.log("✅ You are an adult.");
}

/*
✅ Explanation:
- if checks whether the condition inside ( ) is true.
- If true → code inside {} runs.
- If false → it is skipped.
*/


/**************************************************
 * 2️⃣ if...else STATEMENT
 **************************************************/

console.log("\n➡️ Example 2: if...else Statement");

let temperature = 15;

if (temperature >= 30) {
  console.log("☀️ It's a hot day!");
} else {
  console.log("❄️ It's a cool day!");
}

/*
✅ if...else lets you choose between two paths.
*/


/**************************************************
 * 3️⃣ if...else if...else STATEMENT
 **************************************************/

console.log("\n➡️ Example 3: if...else if...else");

let marks = 85;

if (marks >= 90) {
  console.log("🏆 Grade: A+");
} else if (marks >= 75) {
  console.log("🎓 Grade: A");
} else if (marks >= 60) {
  console.log("🙂 Grade: B");
} else {
  console.log("⚠️ Grade: C");
}

/*
✅ Useful when you have multiple possible outcomes.
*/


/**************************************************
 * 4️⃣ USING CONDITIONALS WITH STRINGS
 **************************************************/

console.log("\n➡️ Example 4: Conditions with Strings");

let city = "Jaipur";

if (city === "Jaipur") {
  console.log("📍 You live in the Pink City!");
} else if (city === "Delhi") {
  console.log("🏙️ You live in the capital!");
} else {
  console.log("🌍 You live somewhere else!");
}

/*
✅ String comparisons are case-sensitive.
"Jaipur" ≠ "jaipur"
*/


/**************************************************
 * 5️⃣ COMPARISON OPERATORS
 **************************************************/

/*
| Operator | Meaning | Example | Result |
|-----------|----------|----------|--------|
| ==  | Equal (value only) | 5 == "5" | true |
| === | Strict equal (value + type) | 5 === "5" | false |
| !=  | Not equal (value only) | 5 != "6" | true |
| !== | Strict not equal | 5 !== "5" | true |
| >, <, >=, <= | Comparison | 10 > 5 | true |
*/

console.log("\n➡️ Example 5: == vs ===");

// Assignment operator (=) assigns value
let x = 10; // = means "assign"
console.log("x =", x);

// == checks equality by converting types (loose comparison)
console.log("5 == '5' →", 5 == "5"); // true (values match after type conversion)

// === checks both value AND type (strict comparison)
console.log("5 === '5' →", 5 === "5"); // false (different types: number vs string)

// != and !== are the opposites
console.log("5 != '5' →", 5 != "5");   // false
console.log("5 !== '5' →", 5 !== "5"); // true


/**************************************************
 * 6️⃣ LOGICAL OPERATORS
 **************************************************/

console.log("\n➡️ Example 6: Logical Operators");

let isOnline = true;
let isAdmin = false;

// AND (&&) → both must be true
if (isOnline && isAdmin) {
  console.log("👑 Admin is online.");
} else {
  console.log("👤 Normal user or offline.");
}

// OR (||) → one condition must be true
if (isOnline || isAdmin) {
  console.log("🟢 Access granted (online or admin).");
}

// NOT (!) → reverses the boolean
if (!isAdmin) {
  console.log("❌ You are not an admin.");
}


/**************************************************
 * 7️⃣ NESTED IF STATEMENTS
 **************************************************/

console.log("\n➡️ Example 7: Nested if Statements");

let loggedIn = true;
let role = "user";

if (loggedIn) {
  if (role === "admin") {
    console.log("Welcome, Admin!");
  } else {
    console.log("Welcome, regular user!");
  }
} else {
  console.log("Please log in first.");
}

/*
✅ Nested ifs are used when one condition depends on another.
*/


/**************************************************
 * 8️⃣ SWITCH STATEMENT
 **************************************************/

console.log("\n➡️ Example 8: switch Statement");

let day = "Tuesday";

switch (day) {
  case "Monday":
    console.log("📅 Start of the week.");
    break;
  case "Tuesday":
    console.log("📅 It's Tuesday!");
    break;
  case "Friday":
    console.log("🎉 Weekend is near!");
    break;
  default:
    console.log("🗓️ Regular day.");
}

/*
✅ switch is used when you want to compare a single value with multiple cases.
✅ Each case must end with 'break' to stop execution.
*/


/**************************************************
 * 9️⃣ TERNARY OPERATOR (? :)
 **************************************************/

console.log("\n➡️ Example 9: Ternary Operator");

let score = 75;

let result = score >= 50 ? "✅ Passed" : "❌ Failed";
console.log("Result:", result);

/*
✅ Short version of if...else
Syntax: condition ? expression_if_true : expression_if_false
*/


/**************************************************
 * 🔟 COMBINED EXAMPLE
 **************************************************/

console.log("\n➡️ Example 10: Combined logic (Numbers + Strings)");

let username = "Akhil";
let password = "12345";

if (username === "Akhil" && password === "12345") {
  console.log("🔓 Login Successful!");
} else if (username === "Akhil" && password !== "12345") {
  console.log("❌ Incorrect password!");
} else {
  console.log("🚫 User not found!");
}


/**************************************************
 * ✅ SUMMARY
 **************************************************/

/*
📘 CONDITIONAL TYPES:
1️⃣ if — check one condition
2️⃣ if...else — choose between two outcomes
3️⃣ if...else if...else — multiple outcomes
4️⃣ switch — match a value with multiple cases
5️⃣ ternary — short form of if...else

📘 OPERATORS:
=   → assignment
==  → equal by value (loose)
=== → equal by value AND type (strict)

📘 LOGICAL OPERATORS:
&& → AND
|| → OR
!  → NOT
*/

console.log("\n✅ Conditional statements explained successfully!");
