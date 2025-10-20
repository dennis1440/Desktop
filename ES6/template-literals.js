// 1. Template literals allows us to have a string that will span across lines
let sentence = `My name is Dennis,
I am from cross river state`;

// 2. Template literals allow us to use both double quote and single quotes in a string
let my_favorite_quote =
  "according to Dennis He who eat eba today will eat semo tomorrow, don't cry 2025";

// 3. Template literals makes it easy to use javascript variable in a string
let full_name = "John philip";
let school = "Uniport";
let age = 65;

let about_me =
  "My name is " +
  full_name +
  " I attended" +
  " " +
  school +
  " at the age of " +
  age;
let about_me = `My name is " + full_name + "I attended" + " " + " at the age of " + age`;
let about_me_two = `My name is ${full_name} I attended ${school} at the age of ${age}`;
console.log(about_me_two);
