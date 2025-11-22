/*
===========================================
CONSTRUCTORS IN JAVASCRIPT — COMPLETE GUIDE
===========================================

DEFINITION (short):
A *constructor* in JavaScript is a function (or class) that initializes a newly created object. 
When invoked with the `new` keyword, the function becomes a constructor: a fresh object is created,
`this` inside the function points to that new object, and (unless the constructor returns an object)
that newly created object is returned.

DETAILED EXPLANATION:
1. Object creation with `new`:
   - A new empty object is created.
   - That object's internal [[Prototype]] is set to the constructor's `.prototype`.
   - The constructor function is executed with `this` bound to the new object.
   - If the constructor returns a non-primitive object explicitly, that object is returned.
     Otherwise, the new object (`this`) is returned.

2. Constructor *functions* vs ES6 `class`:
   - Historically constructor functions (regular functions meant to be called with `new`)
     were used. ES6 introduced `class` syntax which is syntactic sugar over prototype behavior.
   - Both produce objects whose prototype is the class/constructor's `.prototype`.

3. Instance properties vs prototype methods:
   - Defining methods inside the constructor (`this.describe = ...`) creates a new function
     per instance (uses more memory).
   - Defining methods on `Constructor.prototype.method = ...` shares one function between all instances.

4. Calling a constructor function without `new`:
   - If you call a constructor function without `new`, `this` will not be the newly created object.
     In non-strict mode it becomes the global object (window in browsers), causing bugs.
   - Use `new.target` (ES6) or enforce `if (!(this instanceof Constructor)) ...` to guard against misuse.
   - Many modern constructors/classes throw or handle the missing `new`.

5. `new.target`:
   - Inside a function, `new.target` is defined if the function was called with `new`.
   - Useful to detect if the function is used as a constructor.

6. Returning values:
   - If a constructor explicitly returns a non-primitive (object), that value becomes the result.
   - If it returns a primitive (or nothing), the newly created object (`this`) is returned.

Below are examples (based on your code) with detailed comments and expected behaviors.
*/

/* -----------------------------
   Example 1: Constructor functions
   ----------------------------- */
function Person(name, age) {
  // When called with `new`, `this` refers to the newly created object.
  this.name = name;
  this.age = age;

  // You could do initialization logic here (validation, defaulting, etc.)
  // Avoid putting shared methods here (create them on prototype instead).
}

// Constructor function for Car
function Car(make, model) {
  // Setting instance-specific properties
  this.make = make;
  this.model = model;

  // If you do `return { foo: 1 }` here, that object would be returned instead of the new Car instance.
  // If you return a primitive like `return 5`, it's ignored and the new object is returned.
}

// Using `new` — correct way to create an instance:
let myCar = new Car("Toyota", "Camry");
console.log(myCar);
// Expected output (conceptual):
// Car { make: 'Toyota', model: 'Camry' }

/*
 Explanation:
 - `new Car(...)` created a fresh object whose prototype is Car.prototype,
   assigned properties `make` and `model` on it, and returned that object.
*/

/* -----------------------------
   Example 2: Calling a constructor WITHOUT `new`
   ----------------------------- */
let myNewCar = Car("Tata", "Safari"); // NO `new`
console.log(myNewCar);
// Expected output (conceptual):
// undefined

/*
 Explanation:
 - When you call Car as a regular function (without `new`) it does not return anything explicitly
   so the function result is `undefined`.
 - More importantly, inside Car `this` is not bound to a fresh object:
   - In non-strict mode `this` would be the global object (e.g., window in browsers),
     and the function would have unintentionally created global variables `make` and `model`.
   - In strict mode (`'use strict'`) `this` would be `undefined` and assignments like `this.make = ...`
     would throw a TypeError.
 - Conclusion: Always use `new` when calling constructor functions, or guard against incorrect use.
*/

/* -----------------------------
   Example 3: Instance methods vs prototype methods
   ----------------------------- */
function Tea(type) {
  // Instance property
  this.type = type;

  // Method defined inside the constructor: *each instance gets its own copy*.
  // This is fine for small programs, but wastes memory if many instances are created.
  this.describe = function () {
    return `this is a cup of ${this.type}`;
  };
}

let lemonTea = new Tea("lemon tea");
console.log(lemonTea.describe());
// Expected output: "this is a cup of lemon tea"

/*
 Recommendation:
 - If many Tea objects are created, prefer:
     Tea.prototype.describe = function () { ... }
   That way all instances share the same describe function.
*/

/* -----------------------------
   Example 4: Prototype methods (shared)
   ----------------------------- */
function Animal(species) {
  this.species = species;
}

// Add method to prototype so all animals share the same function object
Animal.prototype.sound = function () {
  return `${this.species} makes a sound`;
};

let dog = new Animal("Dog");
console.log(dog.sound()); // "Dog makes a sound"

let cat = new Animal("Cat");
console.log(cat.sound()); // "Cat makes a sound"

/*
 Explanation:
 - sound() is stored once on Animal.prototype.
 - dog and cat access it via the prototype chain: dog.__proto__ === Animal.prototype.
 - Memory-efficient and the conventional pattern for methods.
*/

/* -----------------------------
   Example 5: Enforcing the use of `new` with new.target
   ----------------------------- */
function Drink(name) {
  // `new.target` is undefined when function is called without `new`.
  if (!new.target) {
    // Defensive programming: throw an error to avoid accidental global assignment.
    throw new Error("Drink must be called with new keyword");
  }
  this.name = name;
}

let tea = new Drink("tea"); // OK — creates a Drink instance

try {
  let coffee = Drink("coffee"); // WRONG — no `new`
  // In this code path, the line above will throw and the next line won't run.
  console.log(coffee);
} catch (err) {
  console.error("Error:", err.message);
  // Expected output: "Error: Drink must be called with new keyword"
}

/*
 Why use new.target?
 - It makes constructors safer and easier to debug.
 - Alternative older pattern: `if (!(this instanceof Drink)) return new Drink(name);`
   — that auto-corrects missing `new` by returning a new instance, but it masks programmer errors.
*/

/* -----------------------------
   Advanced: What happens if a constructor returns an object?
   ----------------------------- */
function Box(color) {
  this.color = color;
  // Explicitly return an object — this overrides the default `this` return
  return { sentBack: true, color: "overridden" };
}

let b = new Box("red");
console.log(b);
// Expected: { sentBack: true, color: "overridden" }

/*
 Explanation:
 - Constructor returned a non-primitive object, so `new` returns that object instead of `this`.
 - If Box returned a primitive like `return 5`, that would be ignored and the constructed object would be returned.
*/

/* -----------------------------
   Best Practices & Summary
   -----------------------------
 - Use `new` when calling constructor functions (or use ES6 `class` syntax).
 - Prefer placing methods on the constructor's `.prototype` to share behavior and save memory.
 - Use `new.target` or other guards to ensure constructors are used correctly.
 - Remember that `class` syntax (ES6) is syntactic sugar; it still uses the prototype chain under the hood.
 - Be careful returning objects from constructors — it replaces the instance that would otherwise be returned.
*/

/* -----------------------------
   Quick reference of behaviors shown above (console conceptual outputs)
   -----------------------------
1) new Car("Toyota","Camry") -> Car { make: 'Toyota', model: 'Camry' }
2) Car("Tata","Safari") -> undefined (and may pollute global scope or throw in strict mode)
3) new Tea("lemon tea").describe() -> "this is a cup of lemon tea"
4) new Animal("Dog").sound() -> "Dog makes a sound"
5) new Drink("tea") -> Drink { name: "tea" }
   Drink("coffee") -> throws Error: "Drink must be called with new keyword"
6) new Box("red") -> { sentBack: true, color: "overridden" }
----------------------------- */
