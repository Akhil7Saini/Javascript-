/*
===========================================
💡 POLYMORPHISM IN JAVASCRIPT (OOP CONCEPT)
===========================================

🧠 DEFINITION:
Polymorphism (Greek: "many forms") means the **same function name**
can behave **differently** based on the object that calls it.

In JavaScript, polymorphism allows different classes to define
methods with the same name but different behaviors.

👉 In simple words:
   "One interface — many implementations."

It is mainly achieved through:
✅ Method Overriding (Runtime Polymorphism)
✅ Method Overloading (not truly supported, but can be mimicked)

------------------------------------------------------
🔹 WHY USE POLYMORPHISM?
------------------------------------------------------
✅ Improves code flexibility  
✅ Makes it easy to extend behavior  
✅ Supports the DRY principle (Don’t Repeat Yourself)  
✅ Enables generic function calls
*/

// ------------------------------------------------------
// 🔸 Example 1: METHOD OVERRIDING (Runtime Polymorphism)
// ------------------------------------------------------

class Vehicle {
  start() {
    console.log("Vehicle is starting...");
  }
}

class Car extends Vehicle {
  start() {
    console.log("Car is starting with a key ignition...");
  }
}

class ElectricCar extends Vehicle {
  start() {
    console.log("Electric Car is starting silently ⚡🚗");
  }
}

console.log("====== METHOD OVERRIDING (POLYMORPHISM) ======");
let v1 = new Vehicle();
let v2 = new Car();
let v3 = new ElectricCar();

// Same method name → different behaviors
v1.start(); // Vehicle version
v2.start(); // Car version
v3.start(); // ElectricCar version

console.log("\n");

// ------------------------------------------------------
// 🔸 Example 2: USING POLYMORPHISM THROUGH FUNCTION CALLS
// ------------------------------------------------------

function startVehicle(vehicleObj) {
  // Calls start() — which works differently for each object
  vehicleObj.start();
}

console.log("====== FUNCTION-LEVEL POLYMORPHISM ======");
startVehicle(new Vehicle());
startVehicle(new Car());
startVehicle(new ElectricCar());

console.log("\n");

// ------------------------------------------------------
// 🔸 Example 3: METHOD OVERLOADING (Not native in JS)
// ------------------------------------------------------
/*
JavaScript doesn’t support true method overloading like Java or C++,
but we can simulate it using optional parameters or 'arguments.length'.
*/

class Calculator {
  add(a, b, c) {
    if (arguments.length === 2) {
      console.log(`Sum of two numbers: ${a + b}`);
    } else if (arguments.length === 3) {
      console.log(`Sum of three numbers: ${a + b + c}`);
    } else {
      console.log("Invalid number of arguments");
    }
  }
}

console.log("====== SIMULATED METHOD OVERLOADING ======");
let calc = new Calculator();
calc.add(10, 20);
calc.add(10, 20, 30);

/*
===========================================
🔍 TYPES OF POLYMORPHISM SHOWN ABOVE:
===========================================

1️⃣ Compile-time (Method Overloading)
   - Same method name, different parameter list
   - Not truly supported in JavaScript
   - Can be mimicked using 'arguments' object

2️⃣ Runtime (Method Overriding)
   - Child class redefines a parent class method
   - Achieved using inheritance and 'extends'

===========================================
📘 SUMMARY:
===========================================
✅ Polymorphism → “many forms” of the same method  
✅ Achieved through method overriding in JavaScript  
✅ Overloading can be simulated using logic in one function  
✅ Helps make code flexible, reusable, and extensible  
✅ Polymorphism works hand-in-hand with inheritance  
===========================================
*/
