/* 
=========================================
🧠 1. WHAT IS A CLOSURE
=========================================
A closure is formed when an inner function
"remembers" the variables and environment of
its parent function, even after the parent
function has finished executing.
*/


// Example-1

function outer(){
    let count = 0;

    return function inner(){
        count++;
        return count;
    };
}

let increment = outer();
// console.log(increment());
// console.log(increment());
// console.log(increment());



/*
Explanation:
- When `outer()` is called, it creates `count = 0`.
- It returns the inner function `inner()`.
- Even after outer() finishes, the returned function `counter()` 
  still has access to `count` — thanks to closure.
*/


/* 
=========================================
⚙️ 2. HOW CLOSURES WORK INTERNALLY
=========================================
Every function in JS has access to:
  - Its own local variables
  - Variables from outer (parent) functions
When an inner function is returned, it carries 
these variables along with it — this is closure.
*/


/* 
=========================================
🎯 3. USE CASES OF CLOSURES
=========================================
Closures are useful for:
  1. Data Privacy (encapsulation)
  2. Function Factories
  3. Remembering state in async operations
*/

console.log("\n=== Data Privacy Example ===");

// Example 2 — Data Privacy / Encapsulation
function createBankAccount() {
  let balance = 1000; // Private variable

  return {
    deposit(amount) {
      balance += amount;
      console.log(`Deposited: ${amount}`);
    },
    getBalance() {
      console.log(`Current Balance: ${balance}`);
    }
  };
}

const account = createBankAccount();
// account.deposit(500);   // Deposited: 500
// account.getBalance();   // Current Balance: 1500
// balance is private — cannot access directly
// console.log(account.balance); ❌ --> undefined


console.log("\n=== Function Factory Example ===");

// Example 3 — Function Factory
function multiplier(factor) {
  return function (num) {
    return num * factor;
  };
}

const double = multiplier(2);
const triple = multiplier(3);

// console.log("Double of 5:", double(5)); // 10
// console.log("Triple of 5:", triple(5)); // 15
/*
Each returned function keeps its own copy of "factor".
*/


console.log("\n=== Async Example ===");

// Example 4 — Async Closure
function delayedMessage(msg, delay) {
  setTimeout(function () {
    console.log("Message:", msg);
  }, delay);
}

delayedMessage("Hello, Closure!", 2000);
/*
Even after delayedMessage() finishes executing,
the inner function (inside setTimeout) still remembers
the value of `msg` due to closure.
*/


/* 
=========================================
📚 4. KEY TAKEAWAYS
=========================================
✔ Closure = function + its lexical environment
✔ Helps create private variables
✔ Useful for factory functions & async code
✔ Keeps variables alive in memory as long as the closure exists
*/


/* 
=========================================
⚡ 5. VISUAL SUMMARY
=========================================
Global Scope
│
├── outer() Scope: { count: 0 }
│      └── inner() remembers count
│
└── counter = inner()
Every call to counter() reuses the same remembered variable.
*/