//  Primitive

//  7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

// const score = 100;
// const scoreValue = 100.3;
// console.log("Score is: ", typeof score);

// const isLoggedIn = false;
// const outsideTemp = null;
// let userEmail;
// const insideTemp = undefined;
// console.log("Outside Temperature: ", typeof outsideTemp);
// console.log("Inside Temperature: ", typeof insideTemp);

// const userName = "Hitesh";
// console.log(typeof userName);

// const id = Symbol("123");
// const anotherId = Symbol("123");

// console.log(id === anotherId);

// const bigNumber = 3456543576654356754n

// Reference (Non primitive)

// Array, Objects, Functions

// const heros = ["shaktiman", "naagraj", "doga"];
// let myObj = {
//   name: "hitesh",
//   age: 22,
// };

// const myFunction = function () {
//   console.log("Hello world");
// };

// console.log(typeof myObj);

// https://262.ecma-international.org/5.1/#sec-11.4.3

// let number = 2;

// answer = console.log("2" + number);
// console.log(typeof answer);

// console.log("Kashif" - 2);

// var massage = "Hello World";
// alert(massage);
// alert("Hello World");
// alert("Welcome to JavaScript");
// alert("Have a nice day!");
// alert("Goodbye!");
// alert("See you soon!");
// alert("Pizza\nPizz\nPiz\nPi\nP");
// age = 25;

// finalAge = age + 2;
// // console.log(finalAge);
// age = 23;
// finalAge = age + 2;
// console.log(finalAge);

// let pashto = 80;
// let math = 90;
// let urdu = 100;

// average = (pashto + math + urdu) / 3;
// // console.log(average);
// console.log("Average marks: " + average);

// let age = 20;

// finalAge = age += 15;
// console.log(finalAge);

// let year = 2024;
// year++;

// for (year; year <= 2027; year++) {
//   console.log(year);
// }
// console.log(year);

let marks = 90;

newMarks = ++marks;
console.log(newMarks);
// console.log(marks);

// let num = 5;
// let newNum = num++;
// console.log(newNum);
// console.log(num);
// newNum = ++num;
// console.log(newNum);
// let x = 2;
// let y = x++ + ++x + x++ + ++x;
// console.log(`x: ${x}, y: ${y}`);

// let x = 5;
// let y = x-- + --x;
// console.log(`x: ${x}, y: ${y}`);

// let num1 = "123";
// let num2 = "12";
// let sum = num1 + num2;
// console.log(`Sum is: ${sum}, Type of sum is: ${typeof sum}`);
// console.log(typeof sum);

// let sum1 = Number(num1) + Number(num2);
// console.log(`Sum is: ${sum1}, Type of sum is: ${typeof sum1}`);
// console.log(typeof sum1);

// let sentence = 'The quick brown "fox" jumps over the lazy dog.';
// console.log(sentence);

// let sentence2 = `The quick brown "fox" jumps over the lazy dog. `;
// console.log(sentence2.length);
// console.log(sentence2[5200]);

// let firstName = "Fayaz Ahmad";
// let lastName = "Khan";

// let fullName = firstName + " " + lastName;
// console.log(fullName);

// let a;
// console.log(a);
// console.log(typeof a);

// let b = null;
// console.log(b);
// console.log(typeof b);

// let firstName = "Fayaz Ahmad";
// let lastName = "Khan";
// let fullName = firstName + " " + lastName;
// console.log(fullName);
// console.log(fullName.length);
// console.log(fullName[15]);

// let text = "apnacollege" + 123;
// console.log(text);

// console.log("How are you?");

// console.log(2 + 2);

// let myAge = 35;
// let myMonthSalary = 100000;
// let mySavings = 10000;
// let myYearlySavings = mySavings * 12;

// console.log(
//   `The Age is : ${myAge}. My monthlyl salary is = Rs.${myMonthSalary}/-, I have saved Rs.${myYearlySavings}/- last year in 2025.`
// );

// let a = 5;
// let b = 10;
// // a = b;
// a = a * 5;

// console.log(`The value of a : ${a} and the value of b is ${b * 5}`);

// let age = 16;
// if (age > 18) {
//   console.log(`You can cast the vote because your age is greater than 18.`);
// } else {
//   console.log(`Sorry you can't cast the vote`);
// }

let visitorName = "Fayaz Khan";
let productTitle = "T-Shirt(s)";
let quanity = 3;

console.log(
  `${visitorName} ordered ${quanity} ${productTitle} on XYZ Clothing store.`
);

let num1 = 2;
let num2 = "2";

console.log(2 + num1 - num2);

var city = prompt("Enter your city:");

if (city === "Karachi" || city === "karachi" || city === "KARACHI") {
  document.write("Welcome to the city of lights");
} else {
  document.write(`Barish nahi hoti ${city} mein`);
}
