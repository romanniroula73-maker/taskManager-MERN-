
// ==================================================
// 1. VARIABLES (let, const, var)
// ==================================================

let name = "Roman";
let age = 25;
const country = "Nepal";
var isStudent = true;

// Reassigning let
name = "Roman Niroula";

// const cannot be reassigned
// country = "India"; // Error

console.log(name, age, country, isStudent);


// ==================================================
// 2. DATA TYPES
// ==================================================

let username = "Roman";        // String
let userAge = 25;              // Number
let isActive = true;           // Boolean
let address;                   // Undefined
let middleName = null;         // Null
let skills = ["JS", "React"];  // Array
let user = { name: "Roman" };  // Object

console.log(typeof username);
console.log(typeof userAge);
console.log(typeof isActive);
console.log(typeof address);
console.log(typeof middleName); // object (JavaScript quirk)
console.log(typeof skills);     // object
console.log(typeof user);       // object


// ==================================================
// 3. OPERATORS
// ==================================================

// Arithmetic operators
let a = 20;
let b = 5;

console.log(a + b);  // 25
console.log(a - b);  // 15
console.log(a * b);  // 100
console.log(a / b);  // 4
console.log(a % 3);  // 2
console.log(a ** 2); // 400

// Assignment operators
let total = 10;
total += 5; // total = total + 5
total -= 2;
total *= 2;
total /= 2;

console.log(total);

// Comparison operators
console.log(10 == "10");  // true (loose equality)
console.log(10 === "10"); // false (strict equality)
console.log(10 !== 5);    // true
console.log(10 > 5);      // true
console.log(10 < 5);      // false
console.log(10 >= 10);    // true

// Logical operators
let loggedIn = true;
let isAdmin = false;

console.log(loggedIn && isAdmin); // AND
console.log(loggedIn || isAdmin); // OR
console.log(!loggedIn);           // NOT

// Increment / Decrement
let count = 0;
count++;
count--;
console.log(count);


// ==================================================
// 4. CONDITIONS (if, else if, else, switch)
// ==================================================

let marks = 75;

if (marks >= 80) {
    console.log("Distinction");
} else if (marks >= 60) {
    console.log("First Division");
} else if (marks >= 40) {
    console.log("Pass");
} else {
    console.log("Fail");
}

// Ternary operator
let result = marks >= 40 ? "Pass" : "Fail";
console.log(result);

// Switch
let role = "admin";

switch (role) {
    case "admin":
        console.log("Admin Dashboard");
        break;

    case "user":
        console.log("User Dashboard");
        break;

    default:
        console.log("Guest Dashboard");
}


// ==================================================
// 5. LOOPS
// ==================================================

// For loop
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// While loop
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}

// Do-while loop
let j = 1;

do {
    console.log(j);
    j++;
} while (j <= 5);

// For...of (arrays)
let fruits = ["Apple", "Banana", "Mango"];

for (let fruit of fruits) {
    console.log(fruit);
}

// For...in (object keys)
let student = {
    name: "Roman",
    age: 25,
    country: "Nepal"
};

for (let key in student) {
    console.log(key, student[key]);
}


// ==================================================
// 6. FUNCTIONS
// ==================================================

// Function declaration
function greet(name) {
    return `Hello ${name}`;
}

console.log(greet("Roman"));

// Function expression
const add = function (a, b) {
    return a + b;
};

console.log(add(10, 20));

// Arrow function
const multiply = (a, b) => {
    return a * b;
};

console.log(multiply(5, 4));

// Short arrow function
const square = num => num * num;

console.log(square(5));

// Default parameters
function welcome(name = "Guest") {
    return `Welcome ${name}`;
}

console.log(welcome());


// ==================================================
// 7. ARRAYS
// ==================================================

let tasks = ["Learn JS", "Learn React", "Build App"];

// Access elements
console.log(tasks[0]);
console.log(tasks[1]);

// Change element
tasks[0] = "Learn JavaScript";

// Add elements
tasks.push("Learn Node.js");       // Add at end
tasks.unshift("Learn HTML");       // Add at beginning

// Remove elements
tasks.pop();                       // Remove last
tasks.shift();                     // Remove first

// Array length
console.log(tasks.length);

// Check element
console.log(tasks.includes("Learn React"));

// Find index
console.log(tasks.indexOf("Learn React"));

// Extract portion (doesn't modify original)
console.log(tasks.slice(0, 2));

// Remove/replace elements (modifies original)
tasks.splice(1, 1);

console.log(tasks);


// ==================================================
// 8. OBJECTS
// ==================================================

let userDetails = {
    name: "Roman",
    age: 25,
    country: "Nepal",
    isStudent: true
};

// Access properties
console.log(userDetails.name);
console.log(userDetails["age"]);

// Update property
userDetails.age = 26;

// Add property
userDetails.email = "roman@example.com";

// Delete property
delete userDetails.isStudent;

// Object methods
console.log(Object.keys(userDetails));
console.log(Object.values(userDetails));
console.log(Object.entries(userDetails));

// Check property
console.log("name" in userDetails);

console.log(userDetails);


// ==================================================
// 9. ARRAY METHODS (VERY IMPORTANT FOR REACT)
// ==================================================

let numbers = [1, 2, 3, 4, 5];

// forEach: Execute function for each element
numbers.forEach(num => {
    console.log(num);
});

// map: Create a new transformed array
let doubled = numbers.map(num => num * 2);
console.log(doubled);

// filter: Return elements matching condition
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers);

// find: Return first matching element
let found = numbers.find(num => num > 3);
console.log(found);

// findIndex: Return index of first match
let foundIndex = numbers.findIndex(num => num > 3);
console.log(foundIndex);

// some: At least one element matches
console.log(numbers.some(num => num > 4));

// every: All elements match
console.log(numbers.every(num => num > 0));

// reduce: Combine array into one value
let sum = numbers.reduce((total, num) => {
    return total + num;
}, 0);

console.log(sum);

// sort
let scores = [40, 10, 100, 25];
scores.sort((a, b) => a - b);
console.log(scores);

// reverse
console.log([...scores].reverse());


// ==================================================
// 10. ES6+ FEATURES
// ==================================================

// Template literals
let person = "Roman";
console.log(`Hello ${person}`);

// Destructuring arrays
let colors = ["Red", "Green", "Blue"];
let [first, second] = colors;

console.log(first, second);

// Destructuring objects
let employee = {
    employeeName: "Roman",
    salary: 30000
};

let { employeeName, salary } = employee;
console.log(employeeName, salary);

// Spread operator
let oldTasks = ["Task 1", "Task 2"];
let newTasks = [...oldTasks, "Task 3"];

console.log(newTasks);

// Spread with objects
let oldUser = { name: "Roman", age: 25 };
let updatedUser = { ...oldUser, age: 26 };

console.log(updatedUser);

// Rest parameters
function calculateSum(...values) {
    return values.reduce((total, value) => total + value, 0);
}

console.log(calculateSum(10, 20, 30, 40));

// Default parameters
function sayHello(name = "Guest") {
    console.log(`Hello ${name}`);
}

sayHello();

// Optional chaining
let account = {
    profile: {
        email: "roman@example.com"
    }
};

console.log(account.profile?.email);
console.log(account.settings?.theme);

// Nullish coalescing
let displayName = null;
console.log(displayName ?? "Anonymous");


// ==================================================
// 11. ASYNCHRONOUS JAVASCRIPT (IMPORTANT FOR MERN)
// ==================================================

// setTimeout
setTimeout(() => {
    console.log("Executed after 1 second");
}, 1000);

// Promise
const myPromise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Operation successful");
    } else {
        reject("Operation failed");
    }
});

myPromise
    .then(result => console.log(result))
    .catch(error => console.log(error));

// Async / Await
async function getData() {
    try {
        let result = await myPromise;
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

getData();

// Fetch API
async function fetchUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        console.log(data);

    } catch (error) {
        console.log(error.message);
    }
}

// Uncomment to test API request:
// fetchUsers();


// ==================================================
// 12. MODULES (ES6)
// ==================================================

// In another file: math.js
// export const addNumbers = (a, b) => a + b;

// In this file:
// import { addNumbers } from "./math.js";
// console.log(addNumbers(10, 20));


// ==================================================
// END OF JAVASCRIPT FUNDAMENTALS
// ==================================================
