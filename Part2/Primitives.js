/**************************************************
 * 🧠 PRIMITIVE DATA TYPES IN JAVASCRIPT
 **************************************************/

/*
📘 DEFINITION:
Primitive data types are the most basic and immutable data types in JavaScript.
They are **not objects** and do **not have methods or properties of their own** 
(but JavaScript wraps them with temporary objects when needed).

There are 7 primitive data types:
1️⃣ String
2️⃣ Number
3️⃣ Boolean
4️⃣ Undefined
5️⃣ Null
6️⃣ Symbol
7️⃣ BigInt
*/


/**************************************************
 * 1️⃣ STRING
 **************************************************/

// Represents a sequence of characters (text)
let firstName = "Akhil";
let lastName = 'Saini';
let greeting = `Hello, ${firstName} ${lastName}! 👋`; // ✅ Template Literal (string interpolation)

console.log("➡️ STRING Examples:");
console.log(firstName, lastName);
console.log(greeting); // "Hello, Akhil Saini! 👋"

/*
✅ Unique Features & Methods:
- Template Literals → allow variables and expressions inside backticks (` `)
- Useful Methods:
   .length       → returns string length
   .toUpperCase() / .toLowerCase()
   .includes(), .indexOf(), .slice(), .replace(), .trim()
*/

console.log("Uppercase:", firstName.toUpperCase());
console.log("Includes 'hil'?", firstName.includes("hil"));
console.log("Length of name:", firstName.length);


/**************************************************
 * 2️⃣ NUMBER
 **************************************************/

// Represents both integers and floating-point numbers
let age = 25;
let temperature = 36.6;
let price = 99.99;

console.log("\n➡️ NUMBER Examples:");
console.log("Age:", age, "| Temperature:", temperature, "| Price:", price);

/*
✅ Unique Features:
- All numbers in JS are stored as 64-bit floating-point.
- Special numeric values: Infinity, -Infinity, NaN (Not a Number)
*/

console.log("Infinity Example:", 10 / 0);     // Infinity
console.log("NaN Example:", "hello" * 5);     // NaN (Not a Number)
console.log("isNaN check:", isNaN("abc"));    // true

/*
Useful Methods:
   Number.isInteger(), Number.parseInt(), Number.parseFloat(), .toFixed()
*/

console.log("Fixed Decimal:", price.toFixed(1)); // "100.0"
console.log("Parsed Int:", Number.parseInt("42.5")); // 42


/**************************************************
 * 3️⃣ BOOLEAN
 **************************************************/

// Represents logical values: true or false
let isOnline = true;
let hasAccess = false;

console.log("\n➡️ BOOLEAN Examples:");
console.log("isOnline:", isOnline);
console.log("hasAccess:", hasAccess);

/*
✅ Used for decision making (conditions, loops).
✅ Falsy values: false, 0, "", null, undefined, NaN
✅ Truthy values: everything else
*/

if (isOnline) {
  console.log("User is online ✅");
} else {
  console.log("User is offline ❌");
}


/**************************************************
 * 4️⃣ UNDEFINED
 **************************************************/

// A variable declared but not assigned any value automatically becomes undefined
let score;
console.log("\n➡️ UNDEFINED Example:");
console.log("score:", score); // undefined

/*
✅ Means the variable exists but has no assigned value.
*/


/**************************************************
 * 5️⃣ NULL
 **************************************************/

// Represents intentional absence of value
let emptyValue = null;
console.log("\n➡️ NULL Example:");
console.log("emptyValue:", emptyValue);

/*
✅ Indicates "no value" or "empty object reference".
✅ typeof null === 'object' (a known JavaScript bug since early versions)
*/
console.log("Type of null:", typeof null);


/**************************************************
 * 6️⃣ SYMBOL (Introduced in ES6)
 **************************************************/

// Represents a unique and immutable identifier
let id1 = Symbol("id");
let id2 = Symbol("id");

console.log("\n➡️ SYMBOL Example:");
console.log("Are id1 and id2 equal?", id1 === id2); // false (each Symbol is unique)

/*
✅ Commonly used to create unique object keys.
✅ Symbols are not enumerable — they don’t show up in loops like for...in.
*/

let user = {
  name: "Akhil",
  [id1]: 101
};
console.log("User object with Symbol key:", user);


/**************************************************
 * 7️⃣ BIGINT (Introduced in ES2020)
 **************************************************/

// Used for integers larger than 2^53 - 1 (the limit for Number)
let bigNumber = 1234567890123456789012345678901234567890n;
let anotherBig = 100n;

console.log("\n➡️ BIGINT Example:");
console.log("Big Number:", bigNumber);
console.log("BigInt Addition:", bigNumber + anotherBig);

/*
✅ BigInt allows safe storage and operations on very large integers.
✅ Note: BigInt cannot be mixed with Number directly.
*/

// console.log(bigNumber + 5); // ❌ TypeError: Cannot mix BigInt and Number
console.log("Type of BigInt:", typeof bigNumber);


/**************************************************
 * ✅ SUMMARY TABLE
 **************************************************/

/*
| Data Type | Example | Description | Unique Features / Methods |
|------------|----------|--------------|-----------------------------|
| String     | "Akhil" | Text values | Template literals, toUpperCase(), includes() |
| Number     | 42, 3.14 | Numeric values | NaN, Infinity, toFixed(), parseInt() |
| Boolean    | true/false | Logical values | Used in conditions, truthy/falsy |
| Undefined  | let x; | Variable declared but not defined | Default value of uninitialized vars |
| Null       | null | Intentional absence of value | typeof null → 'object' (bug) |
| Symbol     | Symbol("id") | Unique identifiers | Used as hidden object keys |
| BigInt     | 9007199254740991n | Large integers | Works with “n” suffix |
*/


/**************************************************
 * 🧩 QUICK CHECK: TYPEOF OPERATOR
 **************************************************/

console.log("\n➡️ TYPEOF Results:");
console.log("String →", typeof firstName);
console.log("Number →", typeof age);
console.log("Boolean →", typeof isOnline);
console.log("Undefined →", typeof score);
console.log("Null →", typeof emptyValue); // "object" (quirk)
console.log("Symbol →", typeof id1);
console.log("BigInt →", typeof bigNumber);


/**************************************************
 * ✅ SUMMARY NOTES
 **************************************************/

/*
✔️ Primitive types are immutable — their values cannot be changed directly.
✔️ When you modify a primitive, a new value is created.
✔️ All primitives except 'null' and 'undefined' have object wrapper methods:
   String(), Number(), Boolean(), Symbol(), BigInt()
✔️ Use typeof to check primitive types (except null, which is a special case).
*/

console.log("\n✅ All primitive data types explained successfully!");
