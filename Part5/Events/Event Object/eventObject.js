/*
===========================================
📘 EVENT OBJECT IN JAVASCRIPT
===========================================

🧠 DEFINITION:
The Event Object in JavaScript represents the event that occurred.
When an event (like a click, keypress, mousemove, etc.) happens,
JavaScript automatically creates an object containing all the details 
about that event — such as:

➡️ event type (e.g., "click")
➡️ the element that triggered it (target)
➡️ mouse coordinates (for mouse events)
➡️ key pressed (for keyboard events)
➡️ and many other properties & methods.

You can access this event object by using a parameter (commonly called `event` or `e`)
in the event handler function.
*/

document.addEventListener("DOMContentLoaded", function () {
  // Selecting the button element
  const btn = document.getElementById("clickMe");

  // Adding an event listener to the button
  btn.addEventListener("click", function (event) {
    // 'event' here is the Event Object automatically passed by JS

    console.log("Event Object:", event); // Prints entire event details in console
    console.log("Event Type:", event.type); // e.g., "click"
    console.log("Target Element:", event.target); // The HTML element clicked
    console.log("Mouse X Position:", event.clientX); // X-coordinate of mouse click
    console.log("Mouse Y Position:", event.clientY); // Y-coordinate of mouse click

    // Example action
    alert(`You clicked the button at position X: ${event.clientX}, Y: ${event.clientY}`);
  });
});
