/*
===========================================================
🏦 OOPS IN JAVASCRIPT — BANK MANAGEMENT EXAMPLE
===========================================================

💡 CONCEPTS COVERED:
1️⃣ Class & Object  
2️⃣ Constructor  
3️⃣ Encapsulation  
4️⃣ Abstraction  
5️⃣ Inheritance  
6️⃣ Polymorphism  

===========================================================
🧠 DEFINITION OVERVIEW:
===========================================================
- **Class** → A blueprint for creating objects.
- **Object** → An instance of a class.
- **Constructor** → Initializes object properties when a new object is created.
- **Encapsulation** → Hiding internal data using private fields or restricted access.
- **Abstraction** → Showing only essential details, hiding complex implementation.
- **Inheritance** → Deriving new classes from existing ones.
- **Polymorphism** → Same method behaves differently in different classes.

===========================================================
*/

// 🔹 ABSTRACT CLASS → Defines common structure for all account types
class BankAccount {
  // Private fields (Encapsulation)
  #accountNumber;
  #balance;

  constructor(holderName, accountNumber, balance) {
    // Prevent direct instantiation — Abstraction
    if (new.target === BankAccount) {
      throw new Error("❌ Cannot instantiate abstract class 'BankAccount' directly!");
    }

    this.holderName = holderName;
    this.#accountNumber = accountNumber;
    this.#balance = balance;
  }

  // Public method (shared by all accounts)
  deposit(amount) {
    this.#balance += amount;
    console.log(`✅ Deposited ₹${amount}. New Balance: ₹${this.#balance}`);
  }

  // Protected-style getter (for subclasses)
  _getBalance() {
    return this.#balance;
  }

  // Abstract method (must be implemented by child classes)
  calculateInterest() {
    throw new Error("⚠️ Abstract method 'calculateInterest()' must be implemented in subclass.");
  }

  // Public display method
  displayInfo() {
    console.log(`👤 Holder: ${this.holderName}`);
  }

  // Example of encapsulation — controlled balance access
  getBalancePublicly() {
    console.log(`🔒 Current Balance (read-only): ₹${this.#balance}`);
  }
}

/*
===========================================================
🏦 SUBCLASS 1: SavingsAccount
Implements abstract methods and adds unique behavior.
===========================================================
*/
class SavingsAccount extends BankAccount {
  constructor(holderName, accountNumber, balance, interestRate) {
    super(holderName, accountNumber, balance);
    this.interestRate = interestRate;
  }

  // Polymorphic behavior — different implementation
  calculateInterest() {
    let interest = (this._getBalance() * this.interestRate) / 100;
    console.log(`💰 Savings Interest for ${this.holderName}: ₹${interest.toFixed(2)}`);
  }
}

/*
===========================================================
🏢 SUBCLASS 2: CurrentAccount
Different implementation — shows Polymorphism.
===========================================================
*/
class CurrentAccount extends BankAccount {
  constructor(holderName, accountNumber, balance, overdraftLimit) {
    super(holderName, accountNumber, balance);
    this.overdraftLimit = overdraftLimit;
  }

  calculateInterest() {
    console.log(`🏦 Current Account → No interest. Overdraft Limit: ₹${this.overdraftLimit}`);
  }
}

/*
===========================================================
🏧 SUBCLASS 3: FixedDepositAccount
Extends functionality with abstraction and encapsulation.
===========================================================
*/
class FixedDepositAccount extends BankAccount {
  constructor(holderName, accountNumber, balance, tenure, interestRate) {
    super(holderName, accountNumber, balance);
    this.tenure = tenure;
    this.interestRate = interestRate;
  }

  calculateInterest() {
    let interest = (this._getBalance() * this.interestRate * this.tenure) / 100;
    console.log(`📈 Fixed Deposit Interest (${this.tenure} yrs): ₹${interest.toFixed(2)}`);
  }
}

/*
===========================================================
🧾 DEMONSTRATION OF ALL OOP CONCEPTS
===========================================================
*/

console.log("========== BANK OOP DEMONSTRATION ==========\n");

// 🧠 Abstraction — cannot create an abstract class object
try {
  let base = new BankAccount("Akhil", 1111, 10000);
} catch (err) {
  console.log(err.message);
}

console.log("\n-------------------------");

// 🧱 Inheritance + Encapsulation
let savings = new SavingsAccount("Akhil", 2222, 15000, 5);
savings.displayInfo();
savings.deposit(2000);
savings.calculateInterest(); // Polymorphism
savings.getBalancePublicly();

console.log("\n-------------------------");

// 🏦 Inheritance + Polymorphism
let current = new CurrentAccount("Riya", 3333, 25000, 5000);
current.displayInfo();
current.deposit(5000);
current.calculateInterest(); // Different implementation (Polymorphism)
current.getBalancePublicly();

console.log("\n-------------------------");

// 📈 Abstraction + Polymorphism + Encapsulation
let fd = new FixedDepositAccount("Dev", 4444, 100000, 2, 6.5);
fd.displayInfo();
fd.calculateInterest();
fd.getBalancePublicly();

console.log("\n========== END OF DEMO ==========\n");

/*
===========================================================
🔍 EXPLANATION:
===========================================================

1️⃣ **Class & Constructor**
   - Classes like `BankAccount`, `SavingsAccount`, etc. define blueprints.
   - `constructor()` initializes properties when new objects are created.

2️⃣ **Encapsulation**
   - Private fields (#balance, #accountNumber) hide internal data.
   - Only specific methods (`deposit`, `getBalancePublicly`) can access them.

3️⃣ **Abstraction**
   - The `BankAccount` class cannot be instantiated directly.
   - It defines only *what to do* (`calculateInterest`) — not *how*.

4️⃣ **Inheritance**
   - `SavingsAccount`, `CurrentAccount`, `FixedDepositAccount` inherit 
     from `BankAccount` using `extends`.
   - They reuse common logic (like deposit, displayInfo).

5️⃣ **Polymorphism**
   - Each subclass implements `calculateInterest()` differently.
   - The same method behaves differently depending on the object type.

===========================================================
💬 SAMPLE OUTPUT:
===========================================================

❌ Cannot instantiate abstract class 'BankAccount' directly!

👤 Holder: Akhil
✅ Deposited ₹2000. New Balance: ₹17000
💰 Savings Interest for Akhil: ₹850.00
🔒 Current Balance (read-only): ₹17000

👤 Holder: Riya
✅ Deposited ₹5000. New Balance: ₹30000
🏦 Current Account → No interest. Overdraft Limit: ₹5000
🔒 Current Balance (read-only): ₹30000

👤 Holder: Dev
📈 Fixed Deposit Interest (2 yrs): ₹13000.00
🔒 Current Balance (read-only): ₹100000

===========================================================
📘 SUMMARY:
===========================================================
✅ Encapsulation → Private fields (#)
✅ Abstraction → Abstract base class + hidden logic
✅ Inheritance → 'extends' keyword
✅ Polymorphism → Same method, different implementations
✅ Constructor → Initializes object state
✅ this → Refers to current object instance
===========================================================
*/
