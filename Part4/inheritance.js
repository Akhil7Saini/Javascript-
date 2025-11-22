/*
===========================================
💡 INHERITANCE IN JAVASCRIPT CLASSES
===========================================

🧠 DEFINITION:
Inheritance is a core concept of Object-Oriented Programming (OOP) 
where one class (called the *child* or *subclass*) can inherit properties and methods 
from another class (called the *parent* or *superclass*).

It allows **code reusability**, **organization**, and **hierarchical relationships** 
between classes.

In JavaScript (ES6 and later), inheritance is implemented using the keywords:
👉 `extends` — to inherit from another class
👉 `super()` — to call the parent class constructor or methods

------------------------------------------------------
🔹 WHY USE INHERITANCE?
------------------------------------------------------
✅ Avoids code duplication  
✅ Promotes code reusability  
✅ Helps create logical hierarchies (e.g., Vehicle → Car → ElectricCar)  
✅ Makes code easier to maintain and extend

------------------------------------------------------
🔹 BASIC SYNTAX:
------------------------------------------------------
class Parent {
   constructor() { ... }
   method1() { ... }
}

class Child extends Parent {
   constructor() {
      super(); // calls the Parent constructor
   }
   method2() { ... }
}
*/

// ------------------------------------------------------
// 🔸 Example 1: SINGLE INHERITANCE
// ------------------------------------------------------

class Car {
  constructor(brand, model) {
    this.brand = brand;
    this.model = model;
    console.log(`🚗 Car constructor called for ${this.brand} ${this.model}`);
  }

  start() {
    console.log(`${this.brand} ${this.model} is starting...`);
  }

  stop() {
    console.log(`${this.brand} ${this.model} has stopped.`);
  }
}

// Child class extending parent class Car
class Toyota extends Car {
  constructor(brand, model, price) {
    // Calls the parent class constructor
    super(brand, model);

    // Adds new property specific to Toyota
    this.price = price;
  }

  // New method specific to Toyota class
  displayInfo() {
    console.log(`Brand: ${this.brand}, Model: ${this.model}, Price: ₹${this.price}`);
  }
}

console.log("====== SINGLE INHERITANCE ======");
let fortuner = new Toyota("Toyota", "Fortuner", 4500000);
fortuner.start();
fortuner.displayInfo();
fortuner.stop();

console.log("\n");

// ------------------------------------------------------
// 🔸 Example 2: MULTILEVEL INHERITANCE
// ------------------------------------------------------

class Vehicle {
  constructor(type) {
    this.type = type;
    console.log(`Vehicle constructor called for type: ${this.type}`);
  }

  fuelType() {
    console.log(`${this.type} uses standard fuel.`);
  }
}

// Child class (Car) inherits from Vehicle
class CarType extends Vehicle {
  constructor(type, brand) {
    super(type); // Calls Vehicle constructor
    this.brand = brand;
  }

  showBrand() {
    console.log(`Brand: ${this.brand}`);
  }
}

// Grandchild class inherits from CarType
class ElectricCar extends CarType {
  constructor(type, brand, batteryCapacity) {
    super(type, brand); // Calls CarType constructor
    this.batteryCapacity = batteryCapacity;
  }

  fuelType() {
    console.log(`${this.brand} is an electric car with ${this.batteryCapacity} kWh battery.`);
  }
}

console.log("====== MULTILEVEL INHERITANCE ======");
let tesla = new ElectricCar("Car", "Tesla Model X", 100);
tesla.showBrand();
tesla.fuelType();

console.log("\n");

// ------------------------------------------------------
// 🔸 Example 3: HIERARCHICAL INHERITANCE
// ------------------------------------------------------
// (One parent class → Multiple child classes)

class Animal {
  eat() {
    console.log("Animals eat food.");
  }
}

class Dog extends Animal {
  bark() {
    console.log("Dog barks 🐶");
  }
}

class Cat extends Animal {
  meow() {
    console.log("Cat meows 🐱");
  }
}

console.log("====== HIERARCHICAL INHERITANCE ======");
let dog = new Dog();
dog.eat();
dog.bark();

let cat = new Cat();
cat.eat();
cat.meow();

console.log("\n");

// ------------------------------------------------------
// 🔸 Example 4: METHOD OVERRIDING (Polymorphism in Inheritance)
// ------------------------------------------------------

class ParentCar {
  start() {
    console.log("ParentCar starting...");
  }
}

class ChildCar extends ParentCar {
  // Overriding the parent method
  start() {
    // Call parent method using super
    super.start();
    console.log("ChildCar starting in advanced mode 🚘");
  }
}

console.log("====== METHOD OVERRIDING ======");
let myCar = new ChildCar();
myCar.start();

console.log("\n");

// ------------------------------------------------------
// 🔸 Example 5: MULTIPLE INHERITANCE (Not directly supported in JS)
// ------------------------------------------------------
/*
JavaScript does not support multiple inheritance directly (a class cannot extend more than one class).

However, it can be simulated using "Mixins" — functions that copy methods 
from one class or object to another.
*/

console.log("====== SIMULATED MULTIPLE INHERITANCE USING MIXINS ======");

let Flyable = {
  fly() {
    console.log(`${this.name} can fly ✈️`);
  }
};

let Swimmable = {
  swim() {
    console.log(`${this.name} can swim 🏊`);
  }
};

// Class using mixins
class SuperHero {
  constructor(name) {
    this.name = name;
  }
}

// Copy mixin methods into SuperHero prototype
Object.assign(SuperHero.prototype, Flyable, Swimmable);

let ironman = new SuperHero("Ironman");
ironman.fly();
ironman.swim();

/*
===========================================
🔍 TYPES OF INHERITANCE SHOWN ABOVE:
===========================================

1️⃣ SINGLE INHERITANCE
   - One class inherits from another.
   - Example: Toyota extends Car

2️⃣ MULTILEVEL INHERITANCE
   - A class inherits from a class that already inherited from another class.
   - Example: ElectricCar → CarType → Vehicle

3️⃣ HIERARCHICAL INHERITANCE
   - Multiple child classes inherit from one parent class.
   - Example: Dog, Cat → Animal

4️⃣ MULTIPLE INHERITANCE
   - One class inherits from multiple parent classes.
   - ❌ Not directly supported in JS
   - ✅ Simulated using **Mixins**

5️⃣ METHOD OVERRIDING (Polymorphism)
   - Child class defines a method with the same name as the parent.
   - The child’s method overrides the parent’s version.

===========================================
📘 SUMMARY:
===========================================
✅ Inheritance allows a class to acquire properties and methods of another class.  
✅ Implemented using `extends` and `super()` in JavaScript.  
✅ Promotes code reusability and reduces redundancy.  
✅ JavaScript supports:
   - Single
   - Multilevel
   - Hierarchical
   - (Simulated Multiple via Mixins)
✅ Child classes can override parent methods using the same name.
✅ Classes and inheritance in JS are still prototype-based under the hood.
===========================================
*/
