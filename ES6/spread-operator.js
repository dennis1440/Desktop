// spread operator makes it easy to combine two or mor object together.
// The same thing with two or more arrays
const malesStudents = ["John", "Pauls", "jolly", "Martin"];
const femaleStudents = ["Blessing", "Aisha", "Maryam", "hauwa", "Victory"];

const studentsInClass = [...malesStudents, ...femaleStudents];

console.log(studentsInClass);

// * using spread operator on object
const personLocation = {
  country: "Nigeria",
  state: "Kano state",
  city: "Sabon Gida",
};

const personEducationHistory = {
  university: "lagos state university",
  secondary_school: "All grace college",
  primary_school: "our lady fatima nursery school",
};

const person = {
  first_name: "john",
  last_name: "paul",
  age: 98,
  ...personLocation,
  ...personEducationHistory,
};

console.log(person.university);
