// console.log("hello ayeshac");
// // variable declaration
// // variable is to store data temporarily..we store data somewhere and give location and name
// let name = "ayesha ";
// console.log(name);
// // roles of declaring variable
// // 1.cannot use reserved keywords
// // 2.should be meaningful
// // 3.cannot start with number
// // 4.cannot contain space or hyphen(-) with camel notation first letter small and then capital letter
// let firstName = "ayesha";

// // 5.variables names are case sensitive
// const pi = 3.14;
// console.log(pi);
// // if u reassign the value then use let keyword
// // if u dont want to reassign the value then use const keyword
// // Data Types
// let age = 22; //number data type
// let city = "karachi"; //string data type
// let isloggedIn = true; //boolean data type
// let state; //undefined data type
// let nullvar = null; //null data type

// // javascript is dynamically typed language
// // objects
// // objects are used to store multiple values in a single variable suppose if two variables name and age
// // so we can both store in simgle varible with refernce name and its also called refernce type
// let person = {
//   name: "ayesha",
//   age: 22,
// };
// // with dot notation we can access property
// person.name = "ayesha";
// // bracket notation
// person["age"] = 23;
// console.log(person);
// // factory function
// // factory function is a function that returns an object and we can create multiple objects
// // here create function createPerson with parameters name and age
// function createCircle(radius) {
//   return {
//     radius,
//     draw() {
//       console.log("draw");
//     },
//   };
// }
// const circle = createCircle(1);
// console.log(circle);
// // so we define our logic in one place and we can call this function with multiple values and we get
// // differnt circle objects
// const circle1 = createCircle(2);
// console.log(circle1);
// // camel Notation :first letter of first word is small and first letter of second word is capital
// // pascal Notation :first letter of first word and second word is capital

// // Constuctor Function
// // constructor function is to create or construct object however naming convention is different pascal
// // instead of return use this keyword and this is to refer to that object which excuting code
// function Circle(radius) {
//   this.radius = radius;
//   this.draw = function () {
//     console.log("draw");
//   };
// }
// const another = new Circle(1); // new keyword create empty javascript object x={} and next this to set in
// // in empty object
// // Cloning an Object
// // const Circle = {
// //   radius: 1,
// //   draw: function () {
// //     console.log("draw");
// //   },
// // };
// // const Rectangle = {};
// // for (let key in Circle) Rectangle[key] = Circle[key];

// // console.log(Rectangle);
// // Arrays are used to store multiple values in a single variable with index number
// let selectedColors = ["red", "blue", "green"];
// selectedColors[2] = "yellow";
// console.log(selectedColors[0]);
// // Function building block of js code and a set of statements that performs a task or calculates a value
// function greet(name, lastName) {
//   console.log("hello " + name + " " + lastName);
// }
// // not write semicolon at the end of function bcz we are not
// // assigning function to a variable
// greet("ayesha", "khan");

// // if-else condition
// // if statement is used to make decisions in code based on certain conditions
// // if hour is between 6am to 12pm good morning
// // ottherwise good evening
// let hour = 10;

// if (hour >= 6 && hour < 12) {
//   console.log("good morning");
// } else if (hour >= 12 && hour < 18) {
//   console.log("good afternoon");
// } else {
//   console.log("good evening");
// }
// // loops
// // repeat an action multiple times
// // for loop, while loop, do-while loop,for-in loop, for-of loop
// // for loop ,first statement is initial expression and here  we decalare initlize variable,let i=0 i is index and then
// // after declare frist statement terminate with semicolon,2nd part is condition i<5 when condition not met loop will stop
// // increment i++ means increase the value of i by 1 after each iteration

// for (let i = 0; i < 5; i++) {
//   console.log("hello ayesha");
// }
// for (let i = 5; i <= 10; i++) {
//   console.log("ayesha khan");
// }
// for (let i = 5; i >= 1; i--) {
//   if (i % 2 !== 0) {
//     console.log(i);
//   }
// }
// // template literals
// // used different characters to define our string
// // template literals are enclosed by backticks (` `) instead of single or double quotes
// // and allow embedded expressions using ${expression}
// let userName = "ayesha";
// let message = `hello ${userName}, welcome to js basic tutorial`;
// console.log(message);

// // Filter Method
// // filter method return new array based on condition
// const numbers = [1, -1, 2, 3];
// const filtered = numbers.filter((n) => n >= 0);
// console.log(filtered);
// // n is the numbers array and n>=0 is the condition
