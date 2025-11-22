/*
===========================================
💡 ENCAPSULATION IN JAVASCRIPT (OOP CONCEPT)
===========================================

🧠 DEFINITION:
Encapsulation is the concept of **binding data and methods**
that operate on that data into a single unit (a class),
while **restricting direct access** to some properties.

In simple words:
👉 It’s like keeping data “private” and providing “controlled access” using methods.

Encapsulation ensures:
✅ Data protection  
✅ Controlled modification  
✅ Abstraction (hides implementation details)

------------------------------------------------------
🔹 IN MODERN JAVASCRIPT:
------------------------------------------------------
We use:
- `#propertyName` → to declare a **private field**
- getter and setter methods → to safely access/modify private data
- or closures (in function-based classes)
*/

// ------------------------------------------------------
// 🔸 Example 1: ENCAPSULATION USING PRIVATE FIELDS
// ------------------------------------------------------

class BankAccount {
  // Private fields (accessible only inside the class)
  #balance;
  #accountHolder;

  constructor(accountHolder, balance) {
    this.#accountHolder = accountHolder;
    this.#balance = balance;
  }

  // Public method to show balance safely
  getBalance() {
    console.log(`Account Holder: ${this.#accountHolder}`);
    console.log(`Current Balance: ₹${this.#balance}`);
  }

  // Public method to deposit amount
  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      console.log(`Deposited ₹${amount}. Updated Balance: ₹${this.#balance}`);
    } else {
      console.log("❌ Invalid deposit amount");
    }
  }

  // Public method to withdraw safely
  withdraw(amount) {
    if (amount <= this.#balance) {
      this.#balance -= amount;
      console.log(`Withdrawn ₹${amount}. Remaining Balance: ₹${this.#balance}`);
    } else {
      console.log("❌ Insufficient balance");
    }
  }
}

console.log("====== ENCAPSULATION USING PRIVATE FIELDS ======");
let acc1 = new BankAccount("Akhil Saini", 10000);
acc1.getBalance();
acc1.deposit(5000);
acc1.withdraw(3000);

// ❌ Direct access not allowed → throws error
// console.log(acc1.#balance);  // SyntaxError: Private field '#balance' must be declared in an enclosing class

console.log("\n");

// ------------------------------------------------------
// 🔸 Example 2: ENCAPSULATION USING GETTERS AND SETTERS
// ------------------------------------------------------

class Student {
  constructor(name, marks) {
    this._name = name;
    this._marks = marks;
  }

  // Getter
  get marks() {
    return this._marks;
  }

  // Setter (validation logic)
  set marks(value) {
    if (value < 0 || value > 100) {
      console.log("❌ Invalid marks! Must be between 0 and 100.");
    } else {
      this._marks = value;
      console.log(`✅ Marks updated to ${this._marks}`);
    }
  }

  showInfo() {
    console.log(`Student Name: ${this._name}, Marks: ${this._marks}`);
  }
}

console.log("====== ENCAPSULATION USING GETTERS/SETTERS ======");
let s1 = new Student("Riya", 85);
s1.showInfo();

// Using setter safely
s1.marks = 95;
s1.showInfo();

// Invalid update attempt
s1.marks = 200;

/*
===========================================
🔍 TYPES OF ENCAPSULATION SHOWN ABOVE:
===========================================

1️⃣ Using Private Fields (#field)
   - Data truly hidden from outside access
   - Introduced in ES2022

2️⃣ Using Getters & Setters
   - Allows validation or logic before data change
   - Makes data access controlled & safer

===========================================
📘 SUMMARY:
===========================================
✅ Encapsulation = Data hiding + Controlled access  
✅ Protects internal data from direct modification  
✅ Use `#` for private fields  
✅ Use getter/setter for validation and controlled updates  
✅ Makes code safer, cleaner, and more maintainable  
===========================================
*/
