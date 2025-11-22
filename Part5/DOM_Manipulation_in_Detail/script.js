/*
=====================================================
💡 DOM MANIPULATION IN JAVASCRIPT — COMPLETE EXPLAINED
=====================================================

🧠 DEFINITION:
DOM Manipulation means using JavaScript to **read, create, modify, or remove**
HTML elements and their attributes/styles dynamically at runtime.

We can:
1️⃣ Access elements
2️⃣ Change attributes and styles
3️⃣ Create and insert new elements
4️⃣ Remove elements
5️⃣ Modify text or HTML content
*/

// /////////////////////////////////////////
// 1️⃣ ACCESSING ELEMENTS
// /////////////////////////////////////////

let div = document.querySelector("div");
console.dir(div);

/*
🧠 document.querySelector("selector"):
→ Returns the **first element** matching the given CSS selector (id, class, tag, etc.).
✅ Example: document.querySelector("div") → selects the first <div> in the page.
*/


// /////////////////////////////////////////
// 2️⃣ CHANGING STYLES DYNAMICALLY
// /////////////////////////////////////////

// You can modify any CSS property using `style.propertyName` in camelCase.
div.style.backgroundColor = "purple";  // ✅ Change background color
div.style.color = "white";              // ✅ Change text color
div.style.opacity = "0.8";              // ✅ Set transparency

/*
🧠 Syntax: element.style.property = "value";
→ Updates CSS styles directly from JS.
⚠️ Note: Inline styles override external CSS temporarily.
*/


// /////////////////////////////////////////
// 3️⃣ GETTING & SETTING ATTRIBUTES
// /////////////////////////////////////////

let id = div.getAttribute("id");
console.log("ID Attribute:", id);

let name = div.getAttribute("name");
console.log("Name Attribute:", name);

/*
🧠 getAttribute("attrName"):
→ Returns the value of the given attribute of an element.

🧠 setAttribute("attrName", "value"):
→ Sets or updates the value of an attribute.
*/

let p = document.querySelector("p");
console.dir(p);

let paraClass = p.getAttribute("class");
console.log("Paragraph Class (before):", paraClass);

// Updating the class attribute
p.setAttribute("class", "newClass");
console.log("Paragraph Class (after):", p.getAttribute("class"));

/*
✅ Example Summary:
- getAttribute("id") → returns attribute value.
- setAttribute("class", "newClass") → changes or adds the attribute.
*/


// /////////////////////////////////////////
// 4️⃣ DOM PROPERTIES — tagName, innerText, innerHTML, textContent
// /////////////////////////////////////////

console.log("tagName:", div.tagName); // Returns tag name (DIV)

/*
🧠 element.tagName:
→ Returns the tag name (like "DIV", "P", "H1") of an element.
*/

console.log("innerText:", div.innerText);
/*
🧠 innerText:
→ Returns only the visible text (ignores hidden text and inner HTML tags).
*/

console.log("innerHTML:", div.innerHTML);
/*
🧠 innerHTML:
→ Returns or sets the HTML content (including tags) inside the element.
Example: <div><p>Hello</p></div> → innerHTML gives "<p>Hello</p>"
*/

console.log("textContent:", div.textContent);
/*
🧠 textContent:
→ Returns all text inside the element (including hidden text), without HTML tags.
It shows the entire text node content.
*/


// /////////////////////////////////////////
// 5️⃣ CREATING AND ADDING ELEMENTS
// /////////////////////////////////////////

let newBtn = document.createElement("button"); // Create <button>
newBtn.innerText = "Click Me";                 // Add text to button
newBtn.style.color = "white";
newBtn.style.background = "blue";

console.log("🆕 New Button Created:", newBtn);

/*
🧠 document.createElement("tagName"):
→ Creates a new HTML element in memory (not yet added to DOM).
🧠 element.innerText:
→ Adds or updates visible text content of an element.
*/


// ✅ Adding the element to the DOM

// div.append(newBtn);  // Adds inside div (at the END)
// div.prepend(newBtn); // Adds inside div (at the BEGINNING)
// div.before(newBtn);  // Adds BEFORE div
div.after(newBtn);      // Adds AFTER div

/*
🧠 append(), prepend(), before(), after():
→ Used to insert elements in specific positions in the DOM.
Summary:
| Method     | Placement                                 |
|-------------|-------------------------------------------|
| append()   | At the end inside the selected element     |
| prepend()  | At the start inside the selected element   |
| before()   | Before the selected element (outside it)   |
| after()    | After the selected element (outside it)    |
*/


// /////////////////////////////////////////
// 6️⃣ ADDING A HEADING ELEMENT
// /////////////////////////////////////////

let newHeading = document.createElement("h1");
newHeading.innerHTML = "<i>Hello, I am New</i>"; // Adds italic HTML text

document.querySelector("body").before(newHeading);

/*
🧠 innerHTML:
→ Allows HTML markup inside elements.
🧠 before():
→ Inserts an element before another existing node.
*/


// /////////////////////////////////////////
// 7️⃣ REMOVING ELEMENTS
// /////////////////////////////////////////

let para = document.querySelector("p");
para.remove(); // Removes the <p> element from DOM

/*
🧠 element.remove():
→ Deletes the selected element completely from the document.
*/


// /////////////////////////////////////////
// 8️⃣ QUICK REFERENCE SUMMARY
// /////////////////////////////////////////

/*
📘 COMMON DOM MANIPULATION METHODS & PROPERTIES

| Property / Method           | Description / Use |
|------------------------------|------------------|
| querySelector()              | Select first matching element |
| style.property               | Modify inline CSS |
| getAttribute() / setAttribute() | Get or set attribute value |
| tagName                      | Returns tag name |
| innerText                    | Returns visible text only |
| innerHTML                    | Returns HTML structure inside |
| textContent                  | Returns all text (even hidden) |
| createElement()              | Creates a new element |
| append() / prepend()          | Add inside element (end/start) |
| before() / after()            | Add outside element |
| remove()                     | Remove element from DOM |
*/

console.log("✅ All DOM Manipulation examples executed successfully!");
