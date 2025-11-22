/* 
🎯 1️⃣ Declare an array named `teaFlavors` that contains the strings "green tea", "black tea", and "oolong tea". 
   Access the first element of the array and store it in a variable named `firstTea`.
*/

let teaFlavors = ["green tea", "black tea", "oolong tea"]; 
// 🟦 Arrays are declared using square brackets [].
// 🟨 Elements inside an array are separated by commas.
// 🟩 Each element has an index (starts from 0 → first element).

const firstTea = teaFlavors[0]; 
// 🟠 Access array elements using their index (here, index 0 → "green tea").


/* 
🎯 2️⃣ Declare an array named `cities` containing "London", "Tokyo", "Paris", and "New York". 
   Access the third element in the array and store it in a variable named `favoriteCity`.
*/

let cities = ["London", "Tokyo", "Paris", "New York"];
const favoriteCity = cities[2];
// 🟪 Arrays are zero-indexed → "Paris" is at index 2 (0-London, 1-Tokyo, 2-Paris).


/* 
🎯 3️⃣ You have an array named `teaTypes` containing "herbal tea", "white tea", and "masala chai". 
   Change the second element of the array to "jasmine tea".
*/
let teaTypes = ["herbal tea", "white tea", "masala chai"];
// 🟩 We can directly update an element by accessing it via its index:
teaTypes[1] = "jasmine tea";
// 🟨 Now array becomes ["herbal tea", "jasmine tea", "masala chai"].


/* 
🎯 4️⃣ Declare an array named `citiesVisited` containing "Mumbai" and "Sydney". 
   Add "Berlin" to the array using the `push` method.
*/

let citiesVisited = ["Mumbai", "Sydney"];
citiesVisited.push("Berlin");
// 🟢 push() → adds a new element to the END of an array.
// 🟠 Mutates (changes) the original array.


/* 
🎯 5️⃣ You have an array named `teaOrders` with "chai", "iced tea", "matcha", and "earl grey". 
   Remove the last element of the array using the `pop` method and store it in a variable named `lastOrder`.
*/

let teaOrders = ["chai", "iced tea", "matcha", "earl grey"];
const lastOrder = teaOrders.pop();
// 🟣 pop() → removes the LAST element from the array.
// 🟨 It also RETURNS that element, so we can store it (here → "earl grey").
// 🟢 After pop(): ["chai", "iced tea", "matcha"].


/* 
🎯 6️⃣ You have an array named `popularTeas` containing "green tea", "oolong tea", and "chai". 
   Create a soft copy of this array named `softCopyTeas`.
*/

let popularTeas = ["green tea", "oolong tea", "chai"];
let softCopyTeas = popularTeas;
// 🟥 This is NOT a new array — it’s a *reference* to the same memory location.
// 🟩 Both variables point to the SAME array.
// 🟨 So if we modify one, the other changes too:
popularTeas.pop(); // removes "chai"
console.log(softCopyTeas); // → ["green tea", "oolong tea"] (also changed)


/* 
🎯 7️⃣ You have an array named `topCities` containing "Berlin", "Singapore", and "New York". 
   Create a hard copy of this array named `hardCopyCities`.
*/

let topCities = ["Berlin", "Singapore", "New York"];
let hardCopyCities = [...topCities]; // ✅ spread operator method
// 🟪 The spread operator (...) creates a *new independent array* (a true copy).
// 🟩 Changes to one will not affect the other.
topCities.pop(); // removes "New York"
console.log(hardCopyCities); // still ["Berlin", "Singapore"]


// Alternative hard copy method:
// let hardCopyCities = topCities.slice();
// 🟨 slice() also returns a new array copy.


/* 
🎯 8️⃣ You have two arrays: `europeanCities` containing "Paris" and "Rome", 
   and `asianCities` containing "Tokyo" and "Bangkok". 
   Merge these two arrays into a new array named `worldCities`.
*/

let europeanCities = ["Paris", "Rome"];
let asianCities = ["Tokyo", "Bangkok"];
let worldCities = europeanCities.concat(asianCities);
// 🟢 concat() → joins two or more arrays together.
// 🟪 Returns a *new array* without changing the originals.

console.log(worldCities); // ["Paris", "Rome", "Tokyo", "Bangkok"]


/* 
🎯 9️⃣ You have an array named `teaMenu` containing "masala chai", "oolong tea", "green tea", and "earl grey". 
   Find the length of the array and store it in a variable named `menuLength`.
*/

let teaMenu = ["Masala chai", "oolong tea", "green tea", "earl grey"];
let menuLength = teaMenu.length;
// 🟨 .length → gives the total number of elements in an array.
// 🟩 Here, menuLength = 4.


/* 
🎯 🔟 You have an array named `cityBucketList` containing "Kyoto", "London", "Cape Town", and "Vancouver". 
    Check if "London" is in the array and store the result in a variable named `isLondonInList`.
*/

let cityBucketList = ["Kyoto", "London", "Cape Town", "Vancouver"];
let isLondonInList = cityBucketList.includes("London");
// 🟩 includes() → checks if a specific value exists in the array.
// 🟨 Returns true or false.
// 🟢 Here, isLondonInList = true since "London" exists.
