// Prints a simple message to the console.
// ✅ Use console.log() for normal output, debugging info, or general messages.
console.log("Hello");
// Output: Hello



// Starts a collapsible group in the console (collapsed by default).
// ✅ Use console.groupCollapsed() to organize console output hierarchically.
//    You can open/close the group in the browser DevTools manually.
console.groupCollapsed("World");
// (Starts a new group labeled "World" — contents appear indented underneath)



// Writes output directly to the terminal (Node.js only — not for browsers).
// ❗ process.stdout.write() does NOT add a newline at the end like console.log().
// ✅ Use it for continuous output or progress bars (e.g., printing dots while loading).
process.stdout.write("Akhil");
process.stdout.write("Saini");
// Output (same line): AkhilSaini



// Displays tabular data in an easy-to-read table format.
// ✅ Use console.table() when you have arrays or objects that look better in table form.
console.table({ city: "Jaipur" });
// Output:
// ┌─────────┬─────────┐
// │ (index) │ Values  │
// ├─────────┼─────────┤
// │  city   │ Jaipur  │
// └─────────┴─────────┘



// Prints a warning message in yellow (usually) with a "⚠️" symbol.
// ✅ Use console.warn() for non-critical issues that need attention.
console.warn("Danger");
// Output (styled warning):
// ⚠️ Danger



// (Important: Since you opened a console.groupCollapsed above, 
//  you can close it using console.groupEnd() — otherwise the console may stay nested.)
console.groupEnd();
