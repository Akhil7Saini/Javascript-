console.log("Hello from script");
alert("Hello");


/*
==========================================
💡 WINDOW OBJECT IN JAVASCRIPT
==========================================

🧠 DEFINITION:
The `window` object is the GLOBAL object in the browser.
It represents the browser window (or tab) that contains the webpage.

All global variables, functions, and objects automatically
become members (properties or methods) of the `window` object.

It’s also the root of both:
- BOM (Browser Object Model)
- DOM (Document Object Model)
*/

//////////////////////////////////////////
// 1️⃣ GLOBAL VARIABLE AND FUNCTION
//////////////////////////////////////////

var name = "Akhil";

function greet() {
  console.log("Hello " + name);
}

// Accessing them through window
console.log(window.name);   // "Akhil"
window.greet();             // "Hello Akhil"

/*
✅ Explanation:
- Global variables and functions are stored as properties of `window`.
- So `window.name` and `window.greet()` are the same as `name` and `greet()`.
*/

//////////////////////////////////////////
// 2️⃣ ACCESSING BROWSER INFORMATION
//////////////////////////////////////////

// console.log("Window width:", window.innerWidth);   // Visible width of browser window
// console.log("Window height:", window.innerHeight); // Visible height of browser window

/*
✅ Explanation:
- `innerWidth` and `innerHeight` give the viewport (visible area) size.
*/

//////////////////////////////////////////
// 3️⃣ USING WINDOW METHODS (DIALOGS)
//////////////////////////////////////////

// window.alert("This is an alert!");
// window.confirm("Do you agree?");
// window.prompt("Enter your name:");

/*
✅ Explanation:
- These are built-in methods of the window object.
- They create dialog boxes to interact with the user.
*/

//////////////////////////////////////////
// 4️⃣ WORKING WITH TIMERS
//////////////////////////////////////////

// window.setTimeout(() => {
//   console.log("⏰ This runs after 2 seconds");
// }, 2000);

// window.setInterval(() => {
//   console.log("🔁 This repeats every 3 seconds");
// }, 3000);

/*
✅ Explanation:
- `setTimeout()` → runs a function after a specified delay.
- `setInterval()` → repeatedly runs a function at intervals.
*/

//////////////////////////////////////////
// 5️⃣ RELATION WITH THE DOM
//////////////////////////////////////////

// console.log("Page title:", window.document.title);

/*
✅ Explanation:
- The DOM (Document Object Model) is accessed via `window.document`.
- Example: `window.document.title` gives the current page title.
*/

//////////////////////////////////////////
// 6️⃣ COMMON WINDOW PROPERTIES AND METHODS
//////////////////////////////////////////

/*
Property / Method          Description
---------------------------------------------------------
window.document            → Access the DOM (HTML page)
window.location            → Get or change the URL
window.history             → Access browser history
window.navigator           → Get browser information
window.alert()             → Show alert box
window.setTimeout()        → Execute code after delay
window.clearTimeout()      → Cancel timeout
window.innerWidth/Height   → Viewport size
*/

//////////////////////////////////////////
// 🏁 IN SHORT:
//////////////////////////////////////////

/*
- The `window` object is the GLOBAL CONTAINER for everything in the browser.
- It connects JavaScript with the browser environment.
- It is the ROOT of both BOM and DOM.
*/

// console.log("✅ All examples executed successfully!");


// let heading = document.getElementById("title");
// heading.innerText = "New Title";      // changes text
// heading.innerHTML = "<em>New Title</em>";







/*
==========================================
💡 DOM (Document Object Model) IN JAVASCRIPT
==========================================

🧠 DEFINITION:
The DOM (Document Object Model) is a programming interface that represents
an HTML (or XML) document as a TREE of OBJECTS.

Each HTML element becomes a "node" that JavaScript can access and modify.

Example:
-----------------------------------
<html>
  <body>
    <h1>Hello World</h1>
    <p>This is a paragraph.</p>
  </body>
</html>

DOM Tree Representation:
window
 └── document
      └── html
          ├── head
          └── body
              ├── h1
              └── p
-----------------------------------

⚙️ The browser automatically creates the DOM when the page loads.
JavaScript interacts with this DOM through the `document` object.
*/

//////////////////////////////////////////
// 1️⃣ RELATION BETWEEN WINDOW AND DOCUMENT
//////////////////////////////////////////

console.log(window.document === document); // true

/*
✅ Explanation:
- The `document` object is part of the `window`.
- It represents the HTML content of the web page.
*/


//////////////////////////////////////////
// 2️⃣ EXPLORING & ACCESSING DOM ELEMENTS
//////////////////////////////////////////

// Accessing DOM nodes directly through the body
console.log(document.body); // Prints the <body> element as HTML
console.dir(document.body); // Prints it as a JS object (expandable tree)

// Example: Inspecting a specific child node
console.dir(document.body.childNodes[1]); // Shows the 2nd node inside <body>

// Changing style dynamically
document.body.style.background = "lightgreen"; // Changes background color

// Changing text of a specific child node
document.body.childNodes[3].innerText = "abcd";

// Accessing First Child of Body Tag
console.log(document.body.firstChild);

// Accessing childern of a Parent Tag
console.log(document.querySelector("ul").children)

/*
✅ Explanation:
- `document.body.childNodes` → gives a list of all nodes (text, elements, comments, etc.)
- `childNodes[1]`, `childNodes[3]`, etc., are accessed using index numbers.
- `style.background` modifies the background color of the body.
- `innerText` changes the text inside an element.
*/

/*
📘 console.log() vs console.dir()
-----------------------------------
- `console.log(element)` → shows the element as it appears in HTML form.
- `console.dir(element)` → shows the element as a JS object (with all its properties & methods).
*/

//////////////////////////////////////////
// 2️⃣.1️⃣ EXAMPLE WITH A NORMAL OBJECT
//////////////////////////////////////////

const person = {
  name: "Akhil",
  age: 25,
  greet() {
    console.log("Hello!");
  }
};

console.log("🔹 Using console.log(person):");
console.log(person); // Displays the object (may look compact)

console.log("🔹 Using console.dir(person):");
console.dir(person); // Displays a tree of properties and methods

/*
✅ Difference:
- `console.log()` prints the object in a general way (as it appears).
- `console.dir()` lists all internal properties and functions clearly.
*/


//////////////////////////////////////////
// 2️⃣.2️⃣ EXAMPLE WITH A DOM ELEMENT
//////////////////////////////////////////

// Suppose this script is linked to an HTML file like:
// <h1 id="title">Hello World</h1>

const heading1 = document.getElementById("title");

console.log("🔹 Using console.log(heading):");
console.log(heading1);  // Displays <h1>Hello World</h1> (as HTML element)

console.log("🔹 Using console.dir(heading):");
console.dir(heading1);  // Displays the element as an object with properties

/*
✅ Difference:
- console.log(heading) → shows the actual HTML tag as you see it on the page.
- console.dir(heading) → shows it as a JS object (with innerText, style, id, etc.).
*/


//////////////////////////////////////////
// 3️⃣ ACCESSING ELEMENTS BY SELECTORS
//////////////////////////////////////////

// By ID
let heading = document.getElementById("main-title");

/*
🧠 Definition:
👉 `document.getElementById("idName")`
   - Selects **one single element** with the given `id`.
   - IDs must be unique in an HTML document.
   - Returns `null` if no element with that ID exists.
🔹 Example: <h1 id="main-title">Hello</h1>
   → Returns that <h1> element.
*/


// By class name
let items = document.getElementsByClassName("list-item");

/*
🧠 Definition:
👉 `document.getElementsByClassName("className")`
   - Selects **all elements** with the given `class`.
   - Returns an **HTMLCollection** (live list — auto-updates if DOM changes).
🔹 Example: <li class="list-item">Item 1</li>
   → Returns all <li> elements having class "list-item".
*/


// By tag name
let paragraphs = document.getElementsByTagName("p");

/*
🧠 Definition:
👉 `document.getElementsByTagName("tagName")`
   - Selects **all elements** with the specified tag name (like "p", "div", "h1").
   - Returns an **HTMLCollection** of elements.
🔹 Example: <p>...</p> <p>...</p>
   → Returns all paragraph (<p>) elements.
*/


// Using query selectors
let firstPara = document.querySelector("p");         // selects first <p>
let allParas = document.querySelectorAll("p");       // selects all <p>

/*
🧠 Definition:
👉 `document.querySelector("CSS selector")`
   - Returns the **first element** matching the given CSS selector.
👉 `document.querySelectorAll("CSS selector")`
   - Returns **all matching elements** as a **NodeList** (not live).
   - You can use any valid CSS selector (id, class, tag, attribute, etc.).
🔹 Examples:
   document.querySelector("#main-title") → by ID
   document.querySelector(".list-item")  → by class
   document.querySelector("p")           → by tag
   document.querySelectorAll("li")       → all <li> elements
*/

console.log(heading, items, paragraphs, firstPara, allParas);

/*
✅ Explanation:
These methods allow us to FIND or SELECT elements in the DOM efficiently.
*/


//////////////////////////////////////////
// 4️⃣ DOM MANIPULATION (tagName, innerText, innerHTML, textContent)
//////////////////////////////////////////

// Example element: <h1 id="main-title">Hello <span>World</span></h1>

// Accessing tag name
console.log(heading.tagName); 
/*
🧠 Definition:
👉 `element.tagName`
   - Returns the **name of the HTML tag** (like "H1", "P", "DIV").
   - It is **read-only** and useful to check what kind of element you're working with.
*/


// Using innerText
console.log(heading.innerText);
/*
🧠 Definition:
👉 `element.innerText`
   - Returns the **visible text** inside the element (ignores hidden content).
   - Updates dynamically with CSS (e.g., won’t include text hidden with `display:none`).
   - You can also assign new text to it to change visible content.
*/

// Changing heading using innerText
let heading2 = document.querySelector("h1")
heading2.innerText = "Hello World"

let div = document.querySelector(".div2")
console.dir(div)
div.innerText
div.innerHTML


// Using innerHTML
console.log(heading.innerHTML);
/*
🧠 Definition:
👉 `element.innerHTML`
   - Returns the **HTML markup** inside the element (including child tags).
   - You can also assign new HTML to it to replace inner content completely.
*/


// Using textContent
console.log(heading.textContent);
let head2 = document.querySelector("h2")
head2.textContent
/*
🧠 Definition:
👉 `element.textContent`
   - Returns **all text inside an element**, even if it’s hidden by CSS.
   - Ignores HTML tags and gives plain text.
   - Faster than `innerText` as it doesn’t trigger reflow/repaint.
*/


// Example of modifying using these properties
heading.innerText = "Updated using innerText";
heading.innerHTML = "Updated using <em>innerHTML</em>";
heading.textContent = "Updated using textContent";

/*
✅ Comparison Summary:

| Property       | Returns / Includes                            | Editable | Notes |
|----------------|-----------------------------------------------|-----------|-------|
| tagName        | Element tag name (e.g., "DIV")                | ❌        | Read-only |
| innerText      | Visible text only                             | ✅        | Affected by CSS visibility |
| innerHTML      | HTML markup inside element                    | ✅        | Can insert HTML tags |
| textContent    | All text (hidden or visible) without HTML     | ✅        | Best for pure text |
*/


//////////////////////////////////////////
// 5️⃣ CREATING AND ADDING ELEMENTS
//////////////////////////////////////////

let newPara = document.createElement("p"); // Create a new <p> element
newPara.textContent = "This paragraph was added using JavaScript!";
document.body.appendChild(newPara);        // Add it to the <body>

/*
✅ Explanation:
- `createElement()` creates a new HTML element.
- `appendChild()` adds it into the DOM.
*/


//////////////////////////////////////////
// 6️⃣ REMOVING ELEMENTS
//////////////////////////////////////////

let paraToRemove = document.querySelector("p"); // Select first <p>
document.body.removeChild(paraToRemove);        // Remove it

/*
✅ Explanation:
- You can remove existing elements from the DOM dynamically.
*/


//////////////////////////////////////////
// 7️⃣ COMMONLY USED DOM PROPERTIES & METHODS
//////////////////////////////////////////

/*
Property / Method               Description
---------------------------------------------------------
document.getElementById()       → Select element by ID
document.querySelector()        → Select first matching element
document.createElement()        → Create new element
element.textContent / innerHTML → Change text or HTML content
element.style.property          → Change CSS styles
element.tagName                 → Read tag name
appendChild() / removeChild()   → Add or remove elements
document.body.childNodes        → Access all child nodes in <body>
console.dir()                   → Inspect DOM element structure
*/


//////////////////////////////////////////
// 🏁 IN SHORT:
//////////////////////////////////////////

/*
- The DOM is the OBJECT REPRESENTATION of your HTML page.
- It allows JavaScript to READ and MODIFY webpage content.
- It connects HTML (structure) with JavaScript (logic).
- It is part of the `window` object → accessed as `window.document`.
*/

console.log("✅ All DOM examples executed successfully!");
