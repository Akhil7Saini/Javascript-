/*
===========================================
💡 ABSTRACTION IN JAVASCRIPT (OOP CONCEPT)
===========================================

🧠 DEFINITION:
Abstraction is the process of hiding complex implementation details 
and showing only the **essential features** of an object.

👉 It allows us to focus on *what an object does*, not *how it does it*.
👉 Helps reduce complexity and increases code readability.
👉 Achieved in JS using:
   - Classes and methods (to expose only what’s necessary)
   - Abstract base classes (via convention)
   - Encapsulation with private fields (#)
   - Throwing errors for unimplemented methods

📘 Note:
JavaScript doesn’t have a built-in `abstract` keyword (unlike Java or C#).
We simulate abstraction using **base classes** and **method overriding**.

===========================================
*/

class BankAccount {
  // Private fields — hidden from the outside world (helps abstraction)
  #accountNumber;
  #balance;

  constructor(holderName, accountNumber, balance) {
    if (new.target === BankAccount) {
      throw new Error("❌ Cannot instantiate abstract class 'BankAccount' directly!");
    }
    this.holderName = holderName;
    this.#accountNumber = accountNumber;
    this.#balance = balance;
  }

  // Public method — defines *what* can be done, not *how*
  deposit(amount) {
    this.#balance += amount;
    console.log(`✅ Deposited ₹${amount}. New Balance: ₹${this.#balance}`);
  }

  // Protected-style getter — allows limited, safe access
  _getBalance() {
    return this.#balance;
  }

  // Abstract method — must be implemented by subclasses
  calculateInterest() {
    throw new Error("⚠️ Abstract Method 'calculateInterest()' must be implemented in subclass");
  }

  // Public method to display limited info (abstracting internal details)
  displayInfo() {
    console.log(`👤 Account Holder: ${this.holderName}`);
  }
}

/*
===========================================
🏦 SUBCLASS 1 — SavingsAccount
Implements abstract method from BankAccount.
===========================================
*/
class SavingsAccount extends BankAccount {
  constructor(holderName, accountNumber, balance, interestRate) {
    super(holderName, accountNumber, balance);
    this.interestRate = interestRate;
  }

  // Implementation of abstract method
  calculateInterest() {
    let interest = (this._getBalance() * this.interestRate) / 100;
    console.log(`💰 Interest for ${this.holderName}: ₹${interest}`);
  }
}

/*
===========================================
🏢 SUBCLASS 2 — CurrentAccount
Another subclass showing polymorphism through abstraction.
===========================================
*/
class CurrentAccount extends BankAccount {
  constructor(holderName, accountNumber, balance, overdraftLimit) {
    super(holderName, accountNumber, balance);
    this.overdraftLimit = overdraftLimit;
  }

  calculateInterest() {
    console.log(`🏦 Current Account: No interest, overdraft limit ₹${this.overdraftLimit}`);
  }
}

/*
===========================================
🧾 DEMONSTRATION
===========================================
*/

try {
  let baseAcc = new BankAccount("Akhil", 1111, 5000);
} catch (err) {
  console.log(err.message); // shows abstract restriction
}

console.log();

let savings = new SavingsAccount("Akhil", 2222, 10000, 5);
savings.displayInfo();
savings.deposit(2000);
savings.calculateInterest();

console.log();

let current = new CurrentAccount("Riya", 3333, 15000, 5000);
current.displayInfo();
current.deposit(3000);
current.calculateInterest();

console.log();

/*
===========================================
🔍 EXPLANATION:
===========================================

1️⃣ The class `BankAccount` acts as an **abstract base class**.
   - It contains both concrete (implemented) and abstract (unimplemented) methods.
   - Trying to create an object of `BankAccount` directly throws an error.

2️⃣ The `#accountNumber` and `#balance` are **private fields**.
   - They hide internal data → key feature of **abstraction + encapsulation**.

3️⃣ The method `calculateInterest()` is **abstract**.
   - It only defines *what should be done*, not *how*.
   - Each subclass (`SavingsAccount`, `CurrentAccount`) implements it differently.

4️⃣ This way, we separate the **concept** (common interface) from the **implementation** (details).

===========================================
💬 OUTPUT:
===========================================
❌ Cannot instantiate abstract class 'BankAccount' directly!

👤 Account Holder: Akhil
✅ Deposited ₹2000. New Balance: ₹12000
💰 Interest for Akhil: ₹600

👤 Account Holder: Riya
✅ Deposited ₹3000. New Balance: ₹18000
🏦 Current Account: No interest, overdraft limit ₹5000

===========================================
📘 SUMMARY:
===========================================
✅ Abstraction hides unnecessary details and shows only essential behavior.
✅ Helps manage complexity and improves security.
✅ Achieved using:
   - Base classes with unimplemented methods
   - Private fields (#)
   - Public interfaces
✅ JavaScript uses **class inheritance + conventions** to simulate abstraction.
*/

