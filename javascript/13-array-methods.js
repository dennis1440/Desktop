let students = ["Alex", "Paul"];

// unshift(value) adds a new value to the starting of an array
students.unshift("Timithy", "Ahmed");
console.log(students[1]);

// shift() to remove an the first item from the starting of an array
students.shift();
console.log(students);

// push add a new item to end array
students.push("Maryam", "Victory", "neeke");
console.log(students);

// Pop() removes the last item from an array
students.pop();
console.log(students);

// we use join to turn an array to a string
const updatedstudents = students.join(" ").toUpperCase().split(" ");
console.log(updatedstudents);

const isStudentpresent = students.includes("dennis");
console.log(isStudentpresent);
