// string methods are mostly used to modify the original value of a variable
// who's data type is a string

let myName = "yusuf";
console.log(myName);
let my_school = "lasu";

// toUppercase() changes all the values of variable to uppercase
console.log(myName.toUpperCase());

// includes() checks if a variable contains a specified value
let meNameContainLettero = myName.includes("o");
console.log(myNameContainLettero);

// length helps you in knowing the exact number of character in a string
console.log(myName.length);
console.log(my_school.toLowerCase());

// replaceAll to replace a specified character in string with a new one
console.log(myName.replaceAll("u", "z"));

// slice(start_index, end_index) allow you to cut out a part of string value
// start_index is where to start from while end_index is where to stop at
// although end_index is optional at times
let phone = "Samsung Z10 fold";
let phoneVersion = phone.slice(8, 11);
console.log(phoneVersion);
