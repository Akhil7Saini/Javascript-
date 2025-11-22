/*
==================================================================
📘 ASYNC & AWAIT IN JAVASCRIPT — COMPLETE EXPLANATION
==================================================================

🔹 async and await are modern JavaScript keywords introduced in ES2017 (ES8)
that make asynchronous code look and behave like synchronous code.

They are built on top of Promises, providing a cleaner and easier syntax 
to handle asynchronous operations (like fetching data, API calls, etc.)
*/



/*
==================================================================
2️⃣  WHAT IS async FUNCTION?
==================================================================
👉 Definition:
A function declared with the 'async' keyword automatically returns a Promise.

That means:
- If the function returns a value → Promise resolves with that value.
- If the function throws an error → Promise rejects with that error.
*/

// Example:
async function greetUser() {
  return "👋 Hello User!";
}

// Calling async function
greetUser().then((message) => console.log(message)); // Output: 👋 Hello User!



/*
==================================================================
3️⃣  WHAT IS await?
==================================================================
👉 Definition:
The 'await' keyword can only be used inside an async function.

It makes JavaScript **wait** until a Promise is settled (resolved or rejected),
then returns the result.

It pauses the execution of the async function — but doesn’t block other code.
*/

// Example: Simulating async task using Promise and await
function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("📦 Data fetched from server!");
    }, 2000);
  });
}

async function getData() {
  console.log("⏳ Fetching data...");
  const result = await fetchData(); // Waits here until resolved
  console.log(result);
  console.log("✅ Task completed!");
}

getData();



/*
==================================================================
4️⃣  HOW async / await WORKS INTERNALLY
==================================================================
👉 Internally, async/await uses Promises.

await stops execution inside async function until the Promise settles.
Once resolved, execution resumes with the resolved value.

Behind the scenes:
async/await = syntactic sugar over Promises and .then() chaining
*/


function api(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Weather Data");
            resolve(200); // 200 represent a successful API call
        },3000)
    });
}

async function getWeatherData(){
    await api();
}

getWeatherData();

/*
==================================================================
5️⃣  ERROR HANDLING IN async/await
==================================================================
Just like Promises use .catch(), async/await uses try...catch blocks.

✅ This provides cleaner, more synchronous-like error handling.
*/


function userData(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({name:"Akhil", url: "https://github.com/Akhil7Saini"})
        },2000)
    })
}

async function getUserData(){
    try{
        console.log("Fetching user Data...");
        const data = await userData();
        console.log("User data: ", data);
        console.log("User data fetched successfully");
    }

    catch(error){
        console.log("Error fetching user data ", error);
    }
}

getUserData();


/*
==================================================================
6️⃣  REALISTIC EXAMPLE — SIMULATING API CALLS
==================================================================
This example simulates calling multiple APIs (like fetching users and posts)
and using await to wait for the results.
*/


function fetchPostData(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Post Data Fetched");
        }, 2000);
    })
}

function fetchCommentData(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Comment Data Fetched");
        }, 2000);
    })
}

async function fetchData(){
    console.log("Fetching Data")

    try{
        const postData1 = await fetchPostData();
        console.log("Post Data: ", postData1);
        const commentData1 = await fetchCommentData();
        console.log("Comment Data: ", commentData1);

        console.log("Fetch Complete")
    }

    catch(error){
        console.log("Error occured while fetching data ", error)
    }
    
}

fetchData();

/*
==================================================================
7️⃣ COMBINING async/await WITH PROMISE.ALL()
==================================================================
When multiple async tasks don’t depend on each other,
use Promise.all() to run them concurrently for better performance.
*/

function fetchPostData2(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Post Data Fetched");
        }, 2000);
    })
}

function fetchCommentData2(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Comment Data Fetched");
        }, 2000);
    })
}

async function fetchData2(){
    console.log("Fetching Data")

    try{
        const [postData2, commentData2] = await Promise.all([fetchPostData2(), fetchCommentData2()])

        console.log(postData2);
        console.log(commentData2);

        console.log("Fetch Complete")
    }

    catch(error){
        console.log("Error occured while fetching data ", error)
    }
    
}

fetchData2();


/*
==================================================================
8️⃣  KEY BENEFITS OF ASYNC/AWAIT
==================================================================
✅ Cleaner and easier to read than .then() chains
✅ Looks like synchronous code
✅ Easier error handling using try...catch
✅ Works perfectly with Promises
✅ Ideal for sequential async operations
*/



/*
==================================================================
    SUMMARY
==================================================================
| CONCEPT          | DESCRIPTION |
|------------------|--------------|
| async function   | Always returns a Promise |
| await keyword    | Waits for a Promise to resolve |
| try...catch      | Handles async errors cleanly |
| Promise.all()    | Runs async tasks in parallel |

Async/Await = Cleaner, Modern Replacement for Promises
*/
