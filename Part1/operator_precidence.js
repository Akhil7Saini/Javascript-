/**************************************************
 * ⚙️ OPERATOR PRECEDENCE & ASSOCIATIVITY IN JAVASCRIPT
 **************************************************/

/*
📘 DEFINITION:
Operator precedence determines the **order** in which operators are executed 
when multiple operators appear in a single expression.

📘 ASSOCIATIVITY:
When two operators have the same precedence, associativity determines 
the direction of execution (left-to-right or right-to-left).
*/


/**************************************************
 * 1️⃣ BASIC EXAMPLE
 **************************************************/

let result = 10 + 5 * 2;
console.log("Result of 10 + 5 * 2 =", result); // 20, not 30

/*
🧠 Why?
Because '*' (multiplication) has **higher precedence** than '+' (addition).
So 5 * 2 runs first, then + 10.
*/


/**************************************************
 * 2️⃣ USING PARENTHESES
 **************************************************/

let res2 = (10 + 5) * 2;
console.log("Result of (10 + 5) * 2 =", res2); // 30

/*
✅ Parentheses () have the **highest precedence**.
They override normal operator order.
*/


/**************************************************
 * 3️⃣ COMPARISON VS ASSIGNMENT
 **************************************************/

let a = 5, b = 10, c;
c = a < b;
console.log("\nComparison before Assignment:", c); // true

/*
🧠 '<' (comparison) runs before '=' (assignment)
Precedence of '<' > '='
*/


/**************************************************
 * 4️⃣ MULTIPLE ASSIGNMENTS
 **************************************************/

let x, y, z;
x = y = z = 100;
console.log("\nMultiple assignment:", x, y, z); // 100 100 100

/*
🧠 Assignment '=' has **right-to-left** associativity.
So z = 100 runs first, then y = z, then x = y.
*/


/**************************************************
 * 5️⃣ MIXED ARITHMETIC EXAMPLE
 **************************************************/

let mixed = 10 + 2 * 3 ** 2;
console.log("\n10 + 2 * 3 ** 2 =", mixed); // 28

/*
🧠 Operator order:
1. Exponentiation (**) → 3 ** 2 = 9
2. Multiplication (*) → 2 * 9 = 18
3. Addition (+) → 10 + 18 = 28
*/


/**************************************************
 * 6️⃣ ASSOCIATIVITY EXAMPLES
 **************************************************/

console.log("\nAssociativity Examples:");

// Left-to-right
console.log("100 / 10 * 2 =", 100 / 10 * 2); // (100 / 10) * 2 = 20

// Right-to-left
let power = 2 ** 3 ** 2;
console.log("2 ** 3 ** 2 =", power); // 2 ** (3 ** 2) = 2 ** 9 = 512

/*
✅ Most operators (like +, -, *, /) are **left-to-right**.
✅ Some (like =, **, ternary ?:, typeof) are **right-to-left**.
*/


/**************************************************
 * 7️⃣ LOGICAL OPERATOR PRECEDENCE
 **************************************************/

let val = false || true && false;
console.log("\nfalse || true && false =", val); // false

/*
🧠 '&&' runs before '||'
So: false || (true && false)
     → false || false → false
*/


/**************************************************
 * 8️⃣ TERNARY VS LOGICAL
 **************************************************/

let age = 18;
let msg = age > 18 ? "Adult" : "Teen";
console.log("\nTernary Example:", msg); // "Teen"

/*
✅ Ternary (?:) has **lower precedence** than most arithmetic & logical operators,
so conditions are evaluated before ?: is applied.
*/


/**************************************************
 * 9️⃣ PRECEDENCE TABLE (Simplified)
 **************************************************/

/*
| Precedence | Operator Type           | Operators (Examples)                  | Associativity |
|-------------|--------------------------|--------------------------------------|----------------|
| 20 (highest)| Grouping                 | ( )                                  | n/a            |
| 19          | Member Access            | ., []                                | left → right   |
| 18          | Function Call / new      | () new                               | left → right   |
| 17          | Postfix Increment/Decr.  | x++, x--                             | n/a            |
| 16          | Unary Operators          | ++x, --x, +x, -x, !, typeof, delete  | right → left   |
| 15          | Exponentiation           | **                                   | right → left   |
| 14          | Multiplicative           | *, /, %                              | left → right   |
| 13          | Additive                 | +, -                                 | left → right   |
| 12          | Shift                    | <<, >>, >>>                          | left → right   |
| 11          | Relational               | <, <=, >, >=, in, instanceof         | left → right   |
| 10          | Equality                 | ==, !=, ===, !==                     | left → right   |
| 9           | Bitwise AND              | &                                    | left → right   |
| 8           | Bitwise XOR              | ^                                    | left → right   |
| 7           | Bitwise OR               | \|                                   | left → right   |
| 6           | Logical AND              | &&                                   | left → right   |
| 5           | Logical OR               | \|\|                                 | left → right   |
| 4           | Nullish Coalescing       | ??                                   | left → right   |
| 3           | Conditional (Ternary)    | ? :                                  | right → left   |
| 2           | Assignment               | =, +=, -=, *=, /=, %=, **=, etc.     | right → left   |
| 1 (lowest)  | Comma                    | ,                                    | left → right   |
*/


/**************************************************
 * 🔟 COMMA OPERATOR EXAMPLE (Lowest Precedence)
 **************************************************/

let output = (1 + 2, 3 + 4);
console.log("\nComma Operator Example:", output); // 7

/*
🧠 The comma (,) evaluates both expressions but returns the **last** one.
So (1+2, 3+4) returns 7.
*/


/**************************************************
 * ✅ SUMMARY
 **************************************************/

/*
✔️ Parentheses () can override precedence.
✔️ Multiplication/Division happen before Addition/Subtraction.
✔️ Logical AND (&&) happens before OR (||).
✔️ Exponentiation (**) happens before Multiplication.
✔️ Assignment (=) is right-associative.
✔️ Comma (,) has the lowest precedence.
*/

console.log("\n✅ Operator Precedence and Associativity explained successfully!");
