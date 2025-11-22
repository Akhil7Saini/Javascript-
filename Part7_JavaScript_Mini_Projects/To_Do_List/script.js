document.addEventListener("DOMContentLoaded", () => {
    const todoInput = document.getElementById("todo-input")

const addTaskButton = document.getElementById("add-task-btn")

const todoList = document.getElementById("todo-list")

let tasks = JSON.parse(localStorage.getItem("tasks")) || [] // to store the user inputs
/*
EXPLANATION (step-by-step):

    1) localStorage.getItem("task")
   - `localStorage` is the browser storage that keeps data even after the page is reloaded.
   - `.getItem("task")` tries to read the saved value that was stored under the name/key "task".
   - If nothing was saved with that key, `.getItem(...)` returns `null`.

   Examples:
     - If you previously did localStorage.setItem("task", '["a","b"]'),
       then localStorage.getItem("task") returns the string '["a","b"]'.
     - If nothing was saved under "task", it returns null.

    2) JSON.parse(...)
   - `localStorage` stores only strings. If you saved an array/object you normally did:
       localStorage.setItem("task", JSON.stringify(someArray))
     which stores a JSON string.
   - `JSON.parse(string)` converts that JSON string back into a real JavaScript value (array/object).
     e.g. JSON.parse('["a","b"]') -> ["a", "b"] (an actual array).
   - If `localStorage.getItem("task")` returned `null`, then JSON.parse(null) evaluates to `null`.
     (So after parse you get `null` when nothing was stored.)

    3) || []  (logical OR fallback)
   - The `||` operator returns the left side if it is "truthy"; otherwise it returns the right side.
   - If `JSON.parse(...)` produced a real array (truthy), that array is used.
   - If `JSON.parse(...)` returned `null` (falsy), then `[]` (an empty array) is used instead.
   - In short: this makes sure `tasks` is always an array — either the saved one, or an empty array if nothing was saved.

    4) Putting it together:
   - `let tasks = JSON.parse(localStorage.getItem("task")) || []`
     -> Read the saved JSON string for "task", convert it to a JavaScript value, and if nothing is there, use an empty array.
   - This lets the rest of your code assume `tasks` is an array you can push to, iterate over, etc.
*/

tasks.forEach((task) => renderTask(task));
/*
Why we use tasks.forEach((task) => renderTask(task)):
   - When the page first loads, you want to show any tasks that were already saved in localStorage.
   - The array `tasks` contains all saved tasks (loaded from localStorage at the start).
   - `forEach()` is an array method that loops through every item in the array and runs a function for each one.
   - So `tasks.forEach((task) => renderTask(task))` means:
       "Go through each saved task and call renderTask() to display it on the screen."
*/


addTaskButton.addEventListener("click", () => {
    const taskText = todoInput.value.trim(); // store the input value in "taskText" variable and .trim() is used to trim any extra spces after the input text

    if(taskText === "") return; // check if the input is empty, then return

    // if we get an input
    const newTask = {
        id: Date.now(), // to asign a unique id to each input
        text: taskText, // store the input text
        completed: false // used to check if task is completed or not and based on that we will add the property to it
    }

    tasks.push(newTask) // push the text in the array
    saveTask() // saving the details in local storage
    renderTask(newTask)
    todoInput.value = "" //clear input field
    console.log(tasks)
})


// saving data in local storage

function saveTask(){
    localStorage.setItem("tasks", JSON.stringify(tasks)); 

    /*
    EXPLANATION:

    1) localStorage
   - `localStorage` is a built-in browser object that lets you store small amounts of data
     in the user's browser so it stays saved even after the page is reloaded or the browser is closed.
   - Data is stored per website (origin). It is persistent (until cleared by code or user).

    2) .setItem(key, value)
   - `setItem` is a method on `localStorage` that saves a value under a specific name (a "key").
   - The first argument is the key (here: "tasks"). Think of it as a label for the saved data.
   - The second argument is the value to store — but IMPORTANT: localStorage only stores strings.

    3) JSON.stringify(tasks)
   - `tasks` in your app is an array of task objects (e.g. [{ id: 1, text: "Buy milk", completed: false }, ...]).
   - You cannot store an array or object directly in localStorage; you must convert it to a string.
   - `JSON.stringify(tasks)` converts the `tasks` array into a JSON string, e.g.:
     '[{"id":167..., "text":"Buy milk", "completed":false}, ...]'.
   - That string is what `localStorage` actually saves.

    4) Putting it together
   - `localStorage.setItem("tasks", JSON.stringify(tasks));`
     saves your entire `tasks` array (as a string) under the name "tasks".
   - Later you can read it back and convert it to an array again using:
     `const saved = JSON.parse(localStorage.getItem("tasks"));`

    */
}


// Read task from local storage and render the task to DOM

function renderTask(task){
    const li = document.createElement("li")
    li.setAttribute("data-id", task.id);
    if(task.completed) li.classList.add("completed");
    
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.classList.add("checkbox");

    const span = document.createElement("span");
    span.textContent = task.text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";

    li.append(checkbox, span, delBtn)

    checkbox.addEventListener("change", () => {
        task.completed = checkbox.checked;
        li.classList.toggle("completed", checkbox.checked);

        saveTask();
    })

    delBtn.addEventListener("click", (e) => {
        e.stopPropagation() //prevent toggle from firing

        tasks = tasks.filter((t) => t.id !== task.id);
        li.remove();
        saveTask()
    })

    todoList.appendChild(li)
}
/*
What renderTask() does:
   - The `renderTask()` function’s job is to **display one task on the webpage (in the DOM)**.
   - Every time you add a new task or load an old one, this function will create HTML elements
     (like <li> or <div>) to visually show that task inside the <ul id="todo-list"> element.
   - Example: If a task object looks like { id: 1, text: "Buy milk", completed: false },
     `renderTask()` will create something like:
         <li>Buy milk</li>
     and insert it into the list.

   In short → renderTask() takes the data (from your array) and displays it on the screen.
*/
})


/* 
1) What does "DOMContentLoaded" mean?
   - It is a special browser event that fires when the **HTML document has been completely loaded and parsed**,
     i.e., when all the elements (like buttons, inputs, lists, etc.) are ready to be accessed with JavaScript.
   - It does NOT wait for images, styles, or external files to finish loading — only the HTML structure.

2) Why do we use it?
   - If you run JavaScript code that tries to access HTML elements (like `getElementById`) 
     before those elements exist in the DOM, JavaScript will return `null` or throw an error.
   - For example, if your script is in the `<head>` or loaded before the `<body>` elements are created,
     and you write:
         const button = document.getElementById("add-task-btn");
     it will not find the element because the browser hasn't created it yet.

3) What this event listener does:
   - By writing:
       document.addEventListener("DOMContentLoaded", () => { ... });
     we are telling the browser:
       "Wait until the HTML is fully loaded, THEN run my JavaScript code."

4) What happens inside the callback function:
   - The code inside the arrow function `() => { ... }` runs only after the DOM is ready.
   - That’s where we safely select elements, add event listeners, and update the page.
*/