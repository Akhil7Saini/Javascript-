/*
===========================================
💡 CONSTRUCTOR IN JAVASCRIPT CLASSES
===========================================

🧠 DEFINITION:
A **constructor** is a special method inside a JavaScript class that is automatically 
called when a new object (instance) is created using the `new` keyword.

Its main purpose is to:
👉 Initialize object properties (like brand, model, etc.)
👉 Set up initial values
👉 Prepare the new object for use

There can be only **one constructor** per class.
If no constructor is defined, JavaScript automatically adds an empty one.

Syntax:
---------
class ClassName {
  constructor(parameter1, parameter2, ...) {
    this.property1 = parameter1;
    this.property2 = parameter2;
  }
}

- The keyword `this` refers to the **current instance** being created.
- You must use `new ClassName()` to call the constructor properly.
*/

class ToyotaCar {
  // The constructor method — automatically called when creating a new object
  constructor(brand, model, price) {
    // 'this' refers to the new object being created
    this.brand = brand;
    this.model = model;
    this.price = price;

    console.log(`✅ Constructor called for ${this.brand} ${this.model}`);
  }

  // Method to start the car
  start() {
    console.log(`${this.brand} ${this.model} is starting...`);
  }

  // Method to stop the car
  stop() {
    console.log(`${this.brand} ${this.model} is stopping...`);
  }

  // Setter method to set color
  setColor(clr) {
    this.clr = clr;
  }

  // Getter method to get color
  getColor() {
    console.log(`The color of car is ${this.clr}`);
  }

  // Method to display full car info
  displayInfo() {
    console.log(`Car Info → Brand: ${this.brand}, Model: ${this.model}, Price: ₹${this.price}`);
  }
}

// -----------------------------------------
// Creating objects (instances) using 'new'
// -----------------------------------------

// When we create a new object, the constructor automatically runs
let fortuner = new ToyotaCar("Toyota", "Fortuner", 4500000);
fortuner.start();
fortuner.displayInfo();
fortuner.stop();

console.log();

// Creating another instance
let innova = new ToyotaCar("Toyota", "Innova", 3200000);
innova.displayInfo();

innova.setColor("white");
innova.getColor();
innova.start();

// Updating object property directly
innova.clr = "black";

innova.getColor();

/*
===========================================
🔍 EXPLANATION OF THE ABOVE CODE:
===========================================

1️⃣ The line
      class ToyotaCar { ... }
   defines a class — a blueprint for Toyota cars.

2️⃣ The method
      constructor(brand, model, price) { ... }
   is automatically called when a new ToyotaCar object is created using `new`.

3️⃣ The parameters `brand`, `model`, and `price`
   are passed during object creation, and stored inside each instance using `this`.

4️⃣ Example:
      let fortuner = new ToyotaCar("Toyota", "Fortuner", 4500000);
   - A new empty object is created.
   - The constructor runs and assigns:
         this.brand = "Toyota"
         this.model = "Fortuner"
         this.price = 4500000
   - The new object (`fortuner`) is returned.

5️⃣ Methods like `start()`, `stop()`, and `displayInfo()`
   are shared among all objects through the prototype chain,
   so they are not recreated for each instance (efficient memory use).

6️⃣ When you call:
      fortuner.start();
   The `this` keyword inside start() refers to the `fortuner` object.

7️⃣ Each new object (like `innova`) has its own unique data, 
   but shares the same methods.

===========================================
💬 OUTPUT:
===========================================
✅ Constructor called for Toyota Fortuner
Toyota Fortuner is starting...
Car Info → Brand: Toyota, Model: Fortuner, Price: ₹4500000
Toyota Fortuner is stopping...

✅ Constructor called for Toyota Innova
Car Info → Brand: Toyota, Model: Innova, Price: ₹3200000
white
Toyota Innova is starting...
black

===========================================
📘 SUMMARY:
===========================================
✅ A **constructor** initializes object properties when the class is instantiated.
✅ You can only have one constructor per class.
✅ If no constructor is written, JS creates a default empty one.
✅ The **`this`** keyword refers to the current object instance.
✅ Constructors help make object creation consistent and structured.
✅ Classes in JS are syntactic sugar over the **prototype-based** system.
*/
