// Types
let a = 10; // number
let b = "Hello"; // string
let c = true; // boolean
let d = null; // null
let e; // undefined

const names = ["Ilkin", "Ibadulla", "Sufiye"] // array

const w = ["Hello", 10, true, null] // array with mixed types

const person = {
    name: "Ilkin",
    age: 26,
    hobbies: ["Books", "Movies", "Sports"],
} // object

// const greet = (name) => {
//     console.log("Hello " + name);
// } // arrow function

greet("Ilkin");
greet("Ibadulla");
greet("Sufiye");

function greet(name) {
    console.log("Hello " + name);
} // function

// '', null, undefined, 0, false -> false

// == check only value
// === check value and type
console.log(5 === "5") // false
console.log(5 == "5") // true

// Arithmetic Operators
// +, -, *, /, %

const isEven = (num) => {
    if (num % 2 === 0) {
        return true;
    } else {
        return false;
    }
}

// Assignment Operators
// =, +=, -=, *=, /=

let x = 10;
x += 5;

// Comparison Operators
// >, <, >=, <=

// Logical Operators
// &&, ||, !

// Control Structures
// if, else if, else, switch

const evenNumber = 4 % 2 === 0 ? "Even" : "Odd"; // Ternary Operator

const weekdays = ["Monday", "jbhewdgdjhwbhe", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

// Loops
// for, map

// for (let i = 0; i < weekdays.length; i++) {
//     switch (weekdays[i]) {
//         case "Monday":
//             console.log("It's Monday");
//             break;
//         case "Tuesday":
//             console.log("It's Tuesday");
//             break;
//         case "Wednesday":
//             console.log("It's Wednesday");
//             break;
//         case "Thursday":
//             console.log("It's Thursday");
//             break;
//         case "Friday":
//             console.log("It's Friday");
//             break;
//         case "Saturday":
//             console.log("It's Saturday, weekend!");
//             break;
//         case "Sunday":
//             console.log("It's Sunday, weekend!");
//             break;
//         default:
//             console.log("Not a valid day");
//             break;
//     }
// }

weekdays.map((day) => {
    if (day === "Saturday" || day === "Sunday") {
        console.log("It's " + day + ", weekend!");
    } else {
        console.log("It's " + day);
    }
})

console.log("Hello" + " World"); // concat

// " ", ' ', ` `

console.log(`${a}`); // to use variable in string