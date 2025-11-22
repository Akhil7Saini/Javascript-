/*
===========================================================
💡 WHAT IS A PROTOTYPE IN JAVASCRIPT?
===========================================================

👉 Definition:
A "prototype" in JavaScript is an internal object mechanism that allows one object 
to inherit properties and methods from another. Every JavaScript object 
has a hidden link called [[Prototype]] that refers to another object (its prototype).

If a property or method is not found in the object itself, JavaScript automatically 
looks for it in its prototype, and then in that prototype’s prototype, forming 
a chain known as the **prototype chain**.

Even modern JavaScript classes (`class` keyword in ES6) still use prototypes 
internally — the class syntax is just syntactic sugar. 

This allows **Object-Oriented Programming (OOP)** behavior such as inheritance, 
method overriding, and polymorphism — without needing classical class-based inheritance.

Prototypes enable **code reusability** and **memory efficiency**, since multiple 
objects can share methods defined in one prototype object rather than having their 
own copies.

===========================================================
*/


// 🧩 EXAMPLE 1: Basic Object with its own Method
const student = {
    name: "Akhil",
    marks: 76,
    printmarks: function() {
        console.log(`Marks are ${this.marks}`);
    },
};

console.log(student.name);    // Output: "Akhil"
console.log(student.marks);   // Output: 76
student.printmarks();         // Output: "Marks are 76"

console.log(); // line break


/*
===========================================================
🧩 EXAMPLE 2: Prototype-based Inheritance with __proto__
===========================================================

We create an 'employee' object containing a method calcTax().
Then two new objects (emp1 and emp2):
- emp1 will inherit calcTax() from employee via prototype link.
- emp2 will override calcTax() with its own method.
*/

const employee = {
    calcTax: function() {
        console.log("The tax is 10%");
    },
};

const emp1 = {
    salary: 30000,
};

const emp2 = {
    salary: 45000,
    calcTax: function() {
        console.log("The tax is 20%");
    },
};

// Direct call on employee
employee.calcTax(); // "The tax is 10%"

console.log(emp1.salary);   // 30000
console.log(emp1.calcTax);  // undefined (no calcTax yet)

// Set employee as prototype of emp1 (runtime link)
emp1.__proto__ = employee;  

console.log(emp1.calcTax);  // [Function: calcTax]
emp1.calcTax();             // "The tax is 10%" (inherited)

console.log(emp2.salary);   // 45000
console.log(emp2.calcTax);  // [Function: calcTax]
emp2.calcTax();             // "The tax is 20%" (own method overrides inherited one)

console.log();



/*
===========================================================
🧩 EXAMPLE 3: Using "__proto__" property during object creation
===========================================================

This is a **shorthand way** of linking prototypes directly
when defining an object literal.

Here, 'lenovo' inherits from 'computer'.
*/

let computer = { cpu: 12 };

let lenovo = {
    screen: "HD",
    __proto__: computer, // prototype link established during creation
};

// Accessing properties
console.log(computer.cpu);       // 12
console.log(computer.__proto__); // Object.prototype
console.log(lenovo.screen);      // "HD"
console.log(lenovo.__proto__);   // { cpu: 12 } — lenovo inherits from computer

/*
===========================================================
⚖️ DIFFERENCE between
    "__proto__: computer" 
    and 
    "emp1.__proto__ = employee;"
===========================================================

🟩 "__proto__: computer"
→ Used **inside an object literal** at the time of object creation.
→ Example:
    let lenovo = { __proto__: computer };
→ The prototype link is set **immediately when the object is created**.

🟦 "emp1.__proto__ = employee;"
→ Used **after** the object has already been created.
→ It **modifies** the prototype link at runtime.
→ Example:
    emp1.__proto__ = employee;
→ This approach changes the prototype of an existing object dynamically.

💡 Summary:
Both achieve the same inheritance effect, but the first is *declarative*
(defined inside object creation), and the second is *imperative*
(assigned after creation). 
*/


console.log();



/*
===========================================================
🧩 EXAMPLE 4: Using Modern Prototype Functions
===========================================================

Object.setPrototypeOf() → sets prototype for an existing object.
Object.getPrototypeOf() → gets the prototype of an object.
*/

let genericCar = { tyres: 4 };

let tesla = {
    driver: "AI",
};

// Set prototype manually (modern, safer way)
Object.setPrototypeOf(tesla, genericCar);

// Access properties
console.log(`genericCar.tyres =`, genericCar.tyres);  // 4
console.log(`tesla.driver =`, tesla.driver);          // "AI"
console.log(`tesla.tyres =`, tesla.tyres);            // 4 (inherited)
console.log(`Prototype of tesla =`, Object.getPrototypeOf(tesla)); // { tyres: 4 }
console.log(`Prototype of genericCar =`, Object.getPrototypeOf(genericCar)); // Object.prototype


/*
===========================================================
🎯 CONCLUSION
===========================================================

✔ Every JavaScript object has a prototype (except Object.prototype itself).
✔ Prototypes allow one object to inherit properties and methods from another.
✔ The lookup chain for property access is known as the *prototype chain*.
✔ You can define prototypes using:
   - "__proto__" inside object literals,
   - "obj.__proto__ = otherObj" (after creation),
   - or modern methods like Object.setPrototypeOf().
✔ The ES6 class system is built on top of the same prototype mechanism.

👉 In short:
JavaScript is an Object-Oriented Language that uses **prototypes** 
to implement inheritance rather than traditional classes.
===========================================================
*/
