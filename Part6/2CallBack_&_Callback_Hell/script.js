/*
=========================================
📘 CALLBACKS, CALLBACK HELL & PROMISES IN JAVASCRIPT
=========================================

🧠 1️⃣ WHAT IS A CALLBACK FUNCTION?
-----------------------------------------
A "callback" is a function that is passed as an argument to another function.
It is then executed (called back) inside that function.

Callbacks are used when one function must wait for another function to finish
— for example, in asynchronous programming (setTimeout, fetching data, etc.).
*/

// ✅ Example 1 — Basic Callback Function
function greet(name, callback) {
  console.log("Hello, " + name);
  callback(); // calling the callback function
}

function sayGoodbye() {
  console.log("Goodbye!");
}

// Passing sayGoodbye as callback to greet()
greet("Akhil", sayGoodbye);
/*
Output:
Hello, Akhil
Goodbye!
*/


/*
🧠 2️⃣ ASYNCHRONOUS CALLBACK
-----------------------------------------
In JavaScript, some functions don’t execute immediately — for example:
  - setTimeout()
  - setInterval()
  - fetching data from an API

These are asynchronous functions, and they use callbacks to run code *after*
the async operation completes.
*/

// ✅ Example 2 — Asynchronous Callback with setTimeout()
console.log("Start");

setTimeout(() => {
  console.log("Data fetched after 2 seconds");
}, 2000);

console.log("End");

/*
Output:
Start
End
Data fetched after 2 seconds
Explanation:
- The callback inside setTimeout() runs *after 2 seconds*.
- JavaScript continues executing the rest of the code without waiting.
*/


/*
🧠 3️⃣ CALLBACK HELL 😱
-----------------------------------------
When we have many asynchronous operations that depend on each other,
we start nesting callbacks inside other callbacks.

This creates code that looks like a pyramid — hard to read, hard to maintain,
and very error-prone.

This problem is called "Callback Hell".
*/

// ✅ Example 3 — Callback Hell using nested setTimeout()
console.log("\n--- Callback Hell Example ---");

setTimeout(() => {
  console.log("Step 1: Data fetched");

  setTimeout(() => {
    console.log("Step 2: Data processed");

    setTimeout(() => {
      console.log("Step 3: Data saved");

      setTimeout(() => {
        console.log("Step 4: Task completed!");
      }, 1000);

    }, 1000);

  }, 1000);

}, 1000);

/*
Output (after delays):
Step 1: Data fetched
Step 2: Data processed
Step 3: Data saved
Step 4: Task completed!

This code works fine, but it's messy and difficult to manage if there are
many steps — that’s why developers prefer Promises or async/await.
*/


/*
🧠 4️⃣ FIXING CALLBACK HELL USING PROMISES ✅
-----------------------------------------
Promises allow us to chain asynchronous operations without deep nesting.
They make code cleaner and easier to read.
*/

// ✅ Example 4 — Same logic as callback hell, but with Promises

function step1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Step 1: Data fetched");
      resolve("Step 1 done"); // pass result to next .then()
    }, 1000);
  });
}

function step2() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Step 2: Data processed");
      resolve("Step 2 done");
    }, 1000);
  });
}

function step3() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Step 3: Data saved");
      resolve("Step 3 done");
    }, 1000);
  });
}

/*
🧩 .then() — Explanation
-----------------------------------------
The .then() method is used to handle the result when a Promise is *fulfilled* (resolved).

Syntax:
  promise.then(successCallback).catch(errorCallback).finally(cleanupCallback);

It takes a callback function that runs when the Promise is resolved.
Each .then() returns a new Promise, allowing chaining.
*/

step1()
  .then((result1) => {
    console.log("✅", result1); // "Step 1 done"
    return step2();             // return next Promise
  })
  .then((result2) => {
    console.log("✅", result2); // "Step 2 done"
    return step3();
  })
  .then((result3) => {
    console.log("✅", result3); // "Step 3 done"
    console.log("🎉 Step 4: Task completed!");
  })
  .catch((error) => {
    // if any Promise rejects, this catch block runs
    console.log("❌ Error:", error);
  })
  .finally(() => {
    // runs whether success or failure
    console.log("✨ All tasks finished (success or fail).");
  });

/*
✅ Output:
Step 1: Data fetched
✅ Step 1 done
Step 2: Data processed
✅ Step 2 done
Step 3: Data saved
✅ Step 3 done
🎉 Step 4: Task completed!
✨ All tasks finished (success or fail)

🎯 Cleaner, more readable, easier to debug.
*/


/*
🧾 5️⃣ SUMMARY

| Concept | Description | Example |
|----------|--------------|----------|
| Callback | Function passed as argument to another function | greet("Akhil", sayGoodbye) |
| Async Callback | Callback that runs after async task finishes | setTimeout(() => {}, 1000) |
| Callback Hell | Too many nested callbacks | Nested setTimeout() |
| Promise | Object that represents future completion/failure | new Promise((resolve, reject) => {}) |
| .then() | Handles success result of a Promise | promise.then(result => console.log(result)) |
| .catch() | Handles rejected Promises (errors) | promise.catch(error => console.log(error)) |
| .finally() | Always runs at the end | promise.finally(() => console.log("Done")) |

*/


/*
💡 KEY TAKEAWAY:
- Callbacks are useful but messy when deeply nested.
- Promises flatten the code and make async tasks easier to handle.
- `.then()` handles success, `.catch()` handles errors, and `.finally()` always runs.
*/
