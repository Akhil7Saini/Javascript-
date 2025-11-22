// ===========================================
// 💡 EVENT HANDLING IN JAVASCRIPT
// ===========================================

// Event handling means writing code to respond to user actions
// like clicks, mouse movements, key presses, etc.

let btn1 = document.querySelector("#btn1");

// ----------------------------------------------------------
// ✅ Event Handler Method (Old Way)
// ----------------------------------------------------------
// Here, the 'onclick' property is used to assign an event handler.
// But note: assigning another handler overrides the previous one.

btn1.onclick = () => {
  console.log("btn1 was clicked");
  let a = 25;
  a++;
  console.log(a);
};

// 🧠 Overriding the previous handler
// This will replace the above function completely.
btn1.onclick = () => {
  console.log("Handler 2");
};

// ----------------------------------------------------------
// ✅ Handling Events on Other Elements
// ----------------------------------------------------------
// When the user moves the mouse over the <div>, this function runs.
let div = document.querySelector("div");

div.onmouseover = () => {
  console.log("You are inside the div");
};

// ===========================================
// 💡 EVENT OBJECT
// ===========================================
// The 'event' object contains information about the event
// such as its type, the target element, mouse position, etc.

let btn2 = document.getElementById("btn2");

btn2.onclick = (event) => {
  console.log(event);                // full event object
  console.log(event.type);           // type of event (e.g. "click")
  console.log(event.target);         // element that triggered the event
  console.log(event.clientX, event.clientY); // mouse coordinates
};

// ❌ getElementsByClassName returns a collection (HTMLCollection)
// so you need to access an element using [0] index.
let div2 = document.getElementsByClassName("div2")[0];

div2.onmouseover = (evt) => {
  console.log(evt);                  // event object
  console.log(evt.type);             // "mouseover"
  console.log(evt.target);           // target element
  console.log(evt.clientX, evt.clientY);
};

// ===========================================
// 💡 EVENT LISTENERS
// ===========================================
// addEventListener() is the modern, flexible way to handle events.
// It allows multiple event handlers on the same element.

let btn3 = document.getElementById("btn3");

btn3.addEventListener("click", (e) => {
  let div3 = document.getElementById("div3");

  // Modify styles when button is clicked
  div3.style.fontStyle = "italic";
  div3.style.background = "#B4E50D";
  div3.textContent = "Color of square got Changed";

  // Log event details
  console.log(e);
  console.log(e.type);
  console.log(e.target);
  console.log(e.clientX, e.clientY);
});

// ----------------------------------------------------------
// ✅ Removing Event Listeners
// ----------------------------------------------------------
// To remove a listener, both add and remove must use the SAME function reference.

let div3 = document.querySelector("#div3");

function makeBold() {
  div3.style.fontWeight = "bold";
  console.log("Mouseover event triggered");
}

// Add event listener
div3.addEventListener("mouseover", makeBold);

// Remove after 5 seconds
setTimeout(() => {
  div3.removeEventListener("mouseover", makeBold);
  console.log("Mouseover event removed");
}, 5000);

// ===========================================
// 💡 TOGGLE MODE (Light / Dark)
// ===========================================
// Demonstrates conditional logic and event handling together.
// The mode changes every time user double-clicks the button.

let modeBtn = document.querySelector("#btn");
let currMode = "light"; // initial mode

modeBtn.addEventListener("dblclick", () => {
  if (currMode === "light") {
    // Switch to dark mode
    currMode = "dark";
    document.body.style.background = "black";
    modeBtn.style.background = "white";
    modeBtn.style.color = "black";
  } else {
    // Switch back to light mode
    currMode = "light";
    document.body.style.background = "white";
    modeBtn.style.background = "black";
    modeBtn.style.color = "white";
  }

  console.log(`Mode changed to: ${currMode}`);
});

// ===========================================
// ✅ Summary:
// -------------------------------------------
// 1️⃣ Event Handler → Uses onEvent (old way, one handler only)
// 2️⃣ Event Object → Gives info about the event (type, target, etc.)
// 3️⃣ Event Listener → Modern way, supports multiple handlers
// 4️⃣ removeEventListener → Must use same function reference
// 5️⃣ Practical example → Toggle button demonstrates interactivity
// ===========================================
