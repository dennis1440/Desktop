// destructuring properties in an object
// destructuring makes it easy to access properties defined in an object

const person = {
  full_name: "Dennis Oyama",
  age: 45,
  city: "Benin city",
  hobbies: ["football", "sing", "Dance"],
};
// console,log(person.full_name);
// console.log(person.city);

const { full_name, city } = person;
console.log(full_name);
console.log(city);

// using destructuring on an array
// const studentposition = ["Dennis", "John", "paul", "Yusuf"];
// const first_position = studentposition[0];
// const second_position = studentposition[1];
// const third_position = studentposition[2];

const [first_position, second_position, third_position] = [
  "Dennis",
  "John",
  "Paul",
];
