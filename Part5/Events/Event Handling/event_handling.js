/*
===============================================
💡 EVENT HANDLING IN JAVASCRIPT
===============================================

🧠 DEFINITION:
Event Handling in JavaScript means detecting and responding 
to user actions (called "events") such as clicking a button, 
pressing a key, submitting a form, etc.

In simple words:
👉 Event Handling = "When something happens, do something."

*/

// ==================================================
// 🧩 Example 1 — Inline Event Handling (Old Method)
// ==================================================
// In HTML: <button onclick="alert('Button clicked!')">Click Me</button>
// ❗ Not recommended in modern JS — mixes HTML and JS code.


// ==================================================
// 🧩 Example 2 — Using Event Handler Property (onclick)
// ==================================================

let btn1 = document.createElement("button");
btn1.textContent = "Click Me (Event Handler)";
document.body.appendChild(btn1);

// Attaching event handler directly to the element property
btn1.onclick = function() {
  alert("This button uses an EVENT HANDLER (onclick).");
};

// ❌ If we assign another handler to btn1.onclick, 
// it will REPLACE the previous one.
btn1.onclick = function() {
  alert("This replaced the old handler.");
};


// ==================================================
// 🧩 Example 3 — Using addEventListener() (Modern Way)
// ==================================================

let btn2 = document.createElement("button");
btn2.textContent = "Click Me (Event Listener)";
document.body.appendChild(btn2);

// Attaching event listener to run a function when the event occurs
btn2.addEventListener("click", function() {
  alert("This button uses an EVENT LISTENER (addEventListener).");
});

// ✅ Multiple listeners can exist for the same event
btn2.addEventListener("click", function() {
  console.log("Another listener triggered!");
});


// ==================================================
// 🧩 Example 4 — Using Event Object (Extra Info)
// ==================================================

let btn3 = document.createElement("button");
btn3.textContent = "Show Event Info";
document.body.appendChild(btn3);

// The 'event' object gives details like mouse position, target element, etc.
btn3.addEventListener("click", function(event) {
  console.log("Event Type:", event.type);
  console.log("Target Element:", event.target);
  alert("Event handled using event object — check console for details!");
});


// ==================================================
// 🧩 Example 5 — Practical Use Case
// ==================================================
// Change background color when a button is clicked

let colorBtn = document.createElement("button");
colorBtn.textContent = "Change Background Color";
document.body.appendChild(colorBtn);

colorBtn.addEventListener("click", function() {
  document.body.style.backgroundColor = "lightblue";
  alert("Background color changed!");
});


/*
===============================================
📚 SUMMARY

1️⃣ Event → The action (click, keypress, submit, etc.)
2️⃣ Event Handler → The function assigned to handle it (like onclick).
3️⃣ addEventListener() → Modern method to attach one or more handlers.
4️⃣ event object → Contains information about the event (target, type, etc.)
5️⃣ Always prefer addEventListener() for flexibility and cleaner code.

===============================================
*/
