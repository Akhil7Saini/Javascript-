/**************************************************
 * 🚀 ALL OPERATORS IN JAVASCRIPT
 **************************************************/

/*
 JavaScript Operators are special symbols used to perform operations 
 on values and variables — like +, -, *, /, =, ==, &&, etc.
 
 Categories of operators:
 1️⃣ Arithmetic Operators
 2️⃣ Assignment Operators
 3️⃣ Comparison (Relational) Operators
 4️⃣ Logical Operators
 5️⃣ Bitwise Operators
 6️⃣ String Operators
 7️⃣ Ternary (Conditional) Operator
 8️⃣ Type Operators
*/


/**************************************************
 * 1️⃣ ARITHMETIC OPERATORS
 **************************************************/

// Used to perform basic mathematical operations.
let a = 10;
let b = 3;

console.log("Arithmetic Operators:");
console.log("Addition:", a + b);        // 13
console.log("Subtraction:", a - b);     // 7
console.log("Multiplication:", a * b);  // 30
console.log("Division:", a / b);        // 3.333...
console.log("Modulus (Remainder):", a % b); // 1
console.log("Exponentiation:", a ** b); // 1000
console.log("Increment:", ++a);         // 11 (adds 1 before use)
console.log("Decrement:", --b);         // 2 (subtracts 1 before use)

/*
✅ Use these for mathematical and numeric calculations.
*/


/**************************************************
 * 2️⃣ ASSIGNMENT OPERATORS
 **************************************************/

let x = 10;

console.log("\nAssignment Operators:");
x += 5; // x = x + 5
console.log("x += 5 →", x); // 15
x -= 3; // x = x - 3
console.log("x -= 3 →", x); // 12
x *= 2; // x = x * 2
console.log("x *= 2 →", x); // 24
x /= 4; // x = x / 4
console.log("x /= 4 →", x); // 6
x %= 5; // x = x % 5
console.log("x %= 5 →", x); // 1

/*
✅ Use assignment operators to update variable values concisely.
*/


/**************************************************
 * 3️⃣ COMPARISON (RELATIONAL) OPERATORS
 **************************************************/

let p = 10, q = "10";

console.log("\nComparison Operators:");
console.log("Equal (==):", p == q);        // true  (compares values only)
console.log("Strict Equal (===):", p === q); // false (compares value + type)
console.log("Not Equal (!=):", p != q);      // false
console.log("Strict Not Equal (!==):", p !== q); // true
console.log("Greater Than:", p > 5);        // true
console.log("Less Than:", p < 5);           // false
console.log("Greater or Equal:", p >= 10);  // true
console.log("Less or Equal:", p <= 10);     // true

/*
✅ Use these for comparisons in conditions (if, loops, etc.).
*/


/**************************************************
 * 4️⃣ LOGICAL OPERATORS
 **************************************************/

let isLoggedIn = true;
let isAdmin = false;

console.log("\nLogical Operators:");
console.log("AND (&&):", isLoggedIn && isAdmin); // false
console.log("OR (||):", isLoggedIn || isAdmin);  // true
console.log("NOT (!):", !isAdmin);               // true

/*
✅ Used for combining or negating Boolean values.
*/


/**************************************************
 * 5️⃣ BITWISE OPERATORS
 **************************************************/

// Works on bits (binary representation of numbers)
let m = 5;   // (0101)
let n = 3;   // (0011)

console.log("\nBitwise Operators:");
console.log("AND (&):", m & n);  // 1  (0101 & 0011 = 0001)
console.log("OR (|):", m | n);   // 7  (0101 | 0011 = 0111)
console.log("XOR (^):", m ^ n);  // 6  (0101 ^ 0011 = 0110)
console.log("NOT (~):", ~m);     // -6 (inverts bits)
console.log("Left Shift (<<):", m << 1); // 10 (0101 -> 1010)
console.log("Right Shift (>>):", m >> 1); // 2 (0101 -> 0010)

/*
✅ Used in low-level operations, cryptography, optimization, or hardware interfacing.
*/


/**************************************************
 * 6️⃣ STRING OPERATORS
 **************************************************/

let firstName = "Akhil";
let lastName = "Saini";

console.log("\nString Operators:");
console.log("Concatenation (+):", firstName + " " + lastName); // "Akhil Saini"
console.log("Using +=:", firstName += " " + lastName);         // "Akhil Saini"

/*
✅ Use + or += for combining strings.
*/


/**************************************************
 * 7️⃣ TERNARY (CONDITIONAL) OPERATOR
 **************************************************/

let age = 18;
let canVote = (age >= 18) ? "Yes, can vote" : "No, too young";
console.log("\nTernary Operator Result:", canVote);

/*
✅ Shorthand for if-else conditions:
   condition ? valueIfTrue : valueIfFalse
*/


/**************************************************
 * 8️⃣ TYPE OPERATORS
 **************************************************/

let value = "Hello";
console.log("\nType Operators:");
console.log("typeof:", typeof value); // "string"

let arr = [1, 2, 3];
console.log("instanceof:", arr instanceof Array); // true

/*
✅ typeof → checks the data type of a variable.
✅ instanceof → checks if an object is an instance of a particular class or constructor.
*/


/**************************************************
 * 9️⃣ OPTIONAL CHAINING & NULLISH COALESCING (ES2020+)
 **************************************************/

let user = {
  profile: {
    name: "Akhil"
  }
};

// ?. → avoids error if property doesn’t exist
console.log("\nOptional Chaining & Nullish Coalescing:");
console.log("User name:", user?.profile?.name); // "Akhil"
console.log("User city:", user?.profile?.city); // undefined (no error)

// ?? → returns right-hand value if left is null or undefined
let nickname = null;
console.log("Nickname:", nickname ?? "No nickname"); // "No nickname"

/*
✅ ?. and ?? are safe modern operators to avoid runtime errors.
*/


/**************************************************
 * ✅ SUMMARY TABLE
 **************************************************/

/*
| Category          | Examples                     | Purpose |
|-------------------|------------------------------|----------|
| Arithmetic        | +, -, *, /, %, **            | Math operations |
| Assignment        | =, +=, -=, *=, /=, %=        | Assign/update values |
| Comparison        | ==, ===, !=, !==, >, <, >=   | Compare values |
| Logical           | &&, ||, !                    | Combine Boolean logic |
| Bitwise           | &, |, ^, ~, <<, >>           | Work on bits |
| String            | +, +=                        | Combine text |
| Ternary           | ? :                          | Short if-else |
| Type              | typeof, instanceof           | Check type or class |
| Optional/Nullish  | ?. , ??                      | Handle undefined/null safely |
*/

console.log("\n✅ All JavaScript operators explained successfully!");
