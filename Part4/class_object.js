/*
=====================================================
CLASSES AND OBJECTS IN JAVASCRIPT — DETAILED EXPLANATION
=====================================================

🧠 DEFINITION (in simple terms):
A **class** in JavaScript is a *blueprint* or *template* for creating objects that share the same structure 
(properties) and behavior (methods).  
An **object** is an *instance* of a class — a real entity created using the class that holds actual data.

Although JavaScript has always been prototype-based, ES6 introduced the `class` syntax as a cleaner, 
more readable way to define constructor functions and prototypes.  
Under the hood, JavaScript classes still use prototypes.

------------------------------------------------------
🔹 Key Concepts:
------------------------------------------------------
1️⃣ **Class Declaration:**
   - A class groups together data (properties) and behavior (methods).
   - It defines what every object created from it can do.

2️⃣ **Constructor (not used here, but important):**
   - A special method named `constructor()` runs automatically when a new object is created.
   - It initializes the object’s properties.

3️⃣ **Methods:**
   - Functions defined inside a class that describe what the objects can *do*.
   - All methods are automatically added to the class prototype — meaning all instances share them.

4️⃣ **The `this` keyword:**
   - Refers to the current object instance created from the class.
   - When a method runs on an object, `this` points to that particular object.

5️⃣ **Creating Objects:**
   - The `new` keyword is used to create a new object (instance) from a class.
   - Each object has its own set of properties but shares the same methods through the prototype.

6️⃣ **Encapsulation:**
   - Classes help group related data and functions together, providing structure to the code.

------------------------------------------------------
🔹 CODE EXAMPLE WITH EXPLANATION
------------------------------------------------------
*/

class ToyotaCar {
    // A method (function) to start the car
    start() {
        console.log("start");
    }

    // A method to stop the car
    stop() {
        console.log("stop");
    }

    // A method to set (assign) the brand name of the car
    setBrand(brand) {
        // "this" refers to the current object instance being worked on
        this.brandName = brand;
    }

    // A method to get (retrieve) the brand name
    getBrand() {
        console.log(this.brandName);
    }
}

/*
------------------------------------------------------
🔹 Creating an Object (Instance)
------------------------------------------------------

Here we create an *object* named `fortuner` using the `new` keyword.

- When we write `new ToyotaCar`, JavaScript:
   1. Creates a new empty object.
   2. Sets that object’s prototype to `ToyotaCar.prototype`.
   3. Calls the class’s constructor (if defined) with `this` pointing to the new object.
   4. Returns the new object reference.

Thus, `fortuner` is an instance (object) of the class `ToyotaCar`.
It inherits all methods defined in the class.
*/

let fortuner = new ToyotaCar(); // <- Parentheses optional but recommended

// Calling class methods using the object instance
fortuner.start();         // Output: start
fortuner.stop();          // Output: stop
fortuner.setBrand("Fortuner"); // Assign brand name to this object
fortuner.getBrand();      // Output: Fortuner

/*
------------------------------------------------------
🔹 DEEPER EXPLANATION:
------------------------------------------------------

🧩 1. Class vs Object:
   - Class: A general definition or blueprint. Example: "ToyotaCar".
   - Object: A specific instance created from that blueprint. Example: "fortuner".

🧩 2. Methods are Shared:
   - All objects (instances) created from a class share the same method definitions through the prototype chain.
   - This improves memory efficiency.

🧩 3. Dynamic Property Assignment:
   - The property `brandName` is not defined beforehand in the class.
   - It’s dynamically created when `setBrand()` assigns it using `this.brandName = brand`.

🧩 4. Accessing Methods & Properties:
   - Use `objectName.methodName()` to call methods.
   - Inside methods, use `this.propertyName` to refer to the current object’s data.

🧩 5. Prototype Under the Hood:
   - Even though we use `class` syntax, internally:
     ToyotaCar.prototype.start → refers to the same function shared by all instances.
     ToyotaCar.prototype.stop → same for stop().
   - So, JavaScript classes are still **prototype-based** — the class syntax is just cleaner.

🧩 6. Multiple Objects:
   - You can create as many ToyotaCar objects as needed (Fortuner, Innova, Glanza, etc.)
   - Each will have its own `brandName` but share `start`, `stop`, and `getBrand` methods.

Example:
*/
let innova = new ToyotaCar();
innova.setBrand("Innova");
innova.getBrand(); // Output: Innova

/*
------------------------------------------------------
🔹 SUMMARY:
------------------------------------------------------
✅ A class defines the structure and behavior (methods) of similar objects.
✅ An object is an instance created from that class.
✅ The `this` keyword refers to the object that calls the method.
✅ Methods inside the class are shared through the prototype chain.
✅ The `new` keyword creates a unique instance with its own properties.
✅ Classes improve readability and encapsulation while still using prototypes internally.
------------------------------------------------------
🔹 Quick Output Recap:
------------------------------------------------------
start
stop
Fortuner
Innova
------------------------------------------------------
*/
