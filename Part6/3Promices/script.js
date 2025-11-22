/*
=======================================================
📘 PROMISES IN JAVASCRIPT — COMPLETE & DETAILED GUIDE
=======================================================

🧠 DEFINITION:
A Promise in JavaScript is an object that represents the eventual completion
(or failure) of an asynchronous operation and its resulting value.

It acts like a *“placeholder”* for the result of an operation that hasn’t
finished yet (like fetching data from an API, reading files, etc.).
Promises help us write asynchronous code that looks and behaves more like
synchronous code — making it easier to read and maintain.
*/



/*
=========================================
1️⃣  WHAT IS A PROMISE?
=========================================
A Promise is used to handle asynchronous operations such as:
- API calls (fetching data from a server)
- File loading
- Delayed tasks (timers)
- User interactions

A Promise has two possible outcomes:
✔ It either *resolves* (completes successfully)
❌ or *rejects* (fails with an error).

We use .then(), .catch(), and .finally() to handle these outcomes.
*/

let myPromise = new Promise(function (resolve, reject) {
  let success = true; // simulate success or failure

  if (success) {
    resolve("✅ Operation successful!");
  } else {
    reject("❌ Operation failed!");
  }
});

// .then() executes when the promise is resolved
// .catch() executes when the promise is rejected
// .finally() executes regardless of success or failure
myPromise
  .then((message) => console.log(message))
  .catch((error) => console.log(error))
  .finally(() => console.log("Promise completed"));



/*
=========================================
2️⃣  STATES OF A PROMISE
=========================================
A Promise can be in one of three states:
1. 🕐 Pending   → The async operation is still running.
2. ✅ Fulfilled → The operation finished successfully (resolved).
3. ❌ Rejected  → The operation failed (rejected with an error).

Once a Promise is fulfilled or rejected, it cannot change its state again.
*/



/*
=========================================
3️⃣  ASYNCHRONOUS EXAMPLE WITH setTimeout()
=========================================
Here’s how a Promise can simulate fetching data asynchronously.
*/

function fetchData() {
  return new Promise((resolve, reject) => {
    console.log("Fetching data...");

    setTimeout(() => {
      let dataAvailable = true; // simulate a condition

      if (dataAvailable) {
        resolve("📦 Data received successfully!");
      } else {
        reject("⚠️ Data not found!");
      }
    }, 2000);
  });
}

fetchData()
  .then((data) => console.log(data))
  .catch((error) => console.log(error))
  .finally(() => console.log("Request finished."));



/*
=========================================
4️⃣  PROMISE CHAINING (REAL-LIFE EXAMPLE)
=========================================
Each .then() returns a new Promise, allowing multiple async operations
to run sequentially without nesting (avoiding callback hell).

Below example shows fetching user data, then their orders,
then order details — all in sequence.
*/

function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("✅ Step 1: User data fetched");
      resolve({ userId: 101, name: "Akhil" });
    }, 1000);
  });
}

function getUserOrders(user) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`✅ Step 2: Orders fetched for ${user.name}`);
      resolve(["Order 1", "Order 2", "Order 3"]);
    }, 1500);
  });
}

function getOrderDetails(orders) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`✅ Step 3: Details fetched for ${orders[0]}`);
      resolve({ orderId: 1, product: "Laptop", price: 75000 });
    }, 1000);
  });
}

// Promise chaining sequence
getUser()
  .then((user) => getUserOrders(user))
  .then((orders) => getOrderDetails(orders))
  .then((details) => {
    console.log("✅ Final Step: Order details:", details);
  })
  .catch((error) => {
    console.log("❌ Error occurred:", error);
  })
  .finally(() => {
    console.log("🎯 Process completed.\n");
  });



/*
=========================================
5️⃣  USING PROMISES IN FUNCTIONS
=========================================
Promises are often returned from functions to represent async behavior.
*/

function makeTea(flavor) {
  return new Promise((resolve, reject) => {
    if (!flavor) {
      reject("❌ No flavor provided!");
    } else {
      resolve(`☕ Making ${flavor} tea...`);
    }
  });
}

makeTea("green")
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));



/*
=========================================
6️⃣  PROMISE.ALL()
=========================================
- Executes multiple promises in parallel.
- Waits for *all* of them to resolve.
- If any one fails, the whole Promise.all() rejects.
*/

const p1 = Promise.resolve("✅ Task 1 done");
const p2 = Promise.resolve("✅ Task 2 done");
const p3 = Promise.resolve("✅ Task 3 done");

Promise.all([p1, p2, p3])
  .then((values) => console.log("All tasks done:", values))
  .catch((error) => console.log("One failed:", error));



/*
=========================================
7️⃣  PROMISE.RACE()
=========================================
- Competes multiple promises.
- Returns the result of the *first* promise to settle
  (whether resolved or rejected).
*/

const race1 = new Promise((res) => setTimeout(res, 200, "🏁 A done"));
const race2 = new Promise((res) => setTimeout(res, 100, "🏁 B done"));

Promise.race([race1, race2]).then((value) => console.log(value));



/*
=========================================
8️⃣  ERROR HANDLING IN PROMISES
=========================================
We can handle errors using .catch()
If a promise rejects, control directly goes to .catch()
*/

function randomTask() {
  return new Promise((resolve, reject) => {
    let num = Math.random();
    if (num > 0.5) resolve("🎯 Success with number " + num);
    else reject("💥 Failed with number " + num);
  });
}

randomTask()
  .then((res) => console.log(res))
  .catch((err) => console.log(err))
  .finally(() => console.log("Random task finished"));



/*
=========================================
9️⃣  WHY PROMISES ARE USEFUL
=========================================
✅ Handle asynchronous code in a cleaner, more structured way
✅ Avoid nested callbacks (callback hell)
✅ Allow sequential execution using chaining
✅ Provide consistent error handling with .catch()
✅ Form the foundation of async/await syntax in modern JS
*/



/*
=========================================
🔟  MINI SUMMARY
=========================================
✔ Promise represents future completion of a task
✔ Three states: Pending → Fulfilled / Rejected
✔ resolve() → success
✔ reject() → failure
✔ then() → handle success
✔ catch() → handle error
✔ finally() → always runs
✔ Promise.all() → wait for all promises
✔ Promise.race() → first one wins
*/

console.log("\n✅ All Promise examples executed successfully!");
