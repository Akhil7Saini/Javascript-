/**************************************************
 * VAR vs LET vs CONST in JavaScript
 **************************************************/

/*
 JavaScript has three ways to declare variables:
 1️⃣ var   → old (function-scoped)
 2️⃣ let   → modern (block-scoped)
 3️⃣ const → modern constant (block-scoped, cannot be reassigned)
*/


/**************************************************
 * 1️⃣ VAR
 **************************************************/

// ✅ Declaration and Initialization
var language = "JavaScript";
console.log(language); // Output: JavaScript

// ✅ Can be re-assigned
language = "TypeScript";
console.log(language); // Output: TypeScript

// ✅ Can be re-declared in the same scope (⚠️ risky behavior)
var language = "Python";
console.log(language); // Output: Python

// ⚠️ Function-scoped (NOT block-scoped)
if (true) {
  var framework = "React";
}
console.log(framework); // Output: React (still accessible outside block)

// ⚠️ Hoisted: declared at top but initialized as undefined
console.log(x); // Output: undefined (no error, because var is hoisted)
var x = 10;


/**************************************************
 * 2️⃣ LET
 **************************************************/

// ✅ Declaration and Initialization
let age = 25;
console.log(age); // Output: 25

// ✅ Can be reassigned
age = 30;
console.log(age); // Output: 30

// ❌ Cannot be re-declared in the same scope
// let age = 40; // ❌ Error: Identifier 'age' has already been declared

// ✅ Block-scoped (lives only inside {})
if (true) {
  let city = "Jaipur";
  console.log(city); // Output: Jaipur
}
// console.log(city); // ❌ Error: city is not defined

// ⚠️ Hoisted but not initialized (accessing before declaration → ReferenceError)
// console.log(country); // ❌ Error
let country = "India";


/**************************************************
 * 3️⃣ CONST
 **************************************************/

// ✅ Must be declared and initialized together
const pi = 3.14159;
console.log(pi); // Output: 3.14159

// ❌ Cannot be reassigned
// pi = 3.14; // ❌ Error: Assignment to constant variable.

// ❌ Cannot be re-declared
// const pi = 22/7; // ❌ Error

// ✅ Block-scoped (like let)
if (true) {
  const name = "Akhil";
  console.log(name); // Output: Akhil
}
// console.log(name); // ❌ Error: name is not defined

// ⚠️ For objects and arrays, 'const' prevents reassignment of the variable,
//     BUT you can still modify the contents (object properties or array items).
const person = { name: "Akhil", city: "Jaipur" };
person.city = "Shimla"; // ✅ Allowed (modifying internal property)
console.log(person);

// ❌ Reassignment not allowed:
// person = { name: "John" }; // ❌ Error


/**************************************************
 * 🧠 SUMMARY TABLE
 **************************************************/

/*
| Keyword | Scope          | Re-declaration | Re-assignment | Hoisted | When to Use |
|----------|----------------|----------------|----------------|----------|-------------|
| var      | Function scope | ✅ Yes          | ✅ Yes          | ✅ Yes (undefined) | Avoid in modern JS; legacy code only |
| let      | Block scope    | ❌ No           | ✅ Yes          | ✅ Yes (TDZ*) | Use for variables that can change |
| const    | Block scope    | ❌ No           | ❌ No (but object props can) | ✅ Yes (TDZ*) | Use for constants or fixed references |

TDZ* = Temporal Dead Zone → variable exists but is not accessible before declaration
*/

/**************************************************
 * ✅ Best Practice
 **************************************************/

/*
1️⃣ Use 'const' by default — it ensures safety and clarity.
2️⃣ Use 'let' only when you know the variable’s value will change.
3️⃣ Avoid 'var' — it can cause unpredictable behavior due to hoisting and lack of block scope.
*/

console.log("\n✅ var, let, const explained successfully!");
