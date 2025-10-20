const profileBio = {
  firstName: "john",
  lastName: "Patrick",
  age: 76,
  hubbies: ["singing", "writting"],
  isClassCaptain: true,
  currentLocation: {
    country: "Ngeria",
    state: "Federal capital",
    city: "Abuja",
    coodinates: {
      latitude: 76.8,
      longtitude: 34.9,
    },
  },
};

let fullName = profileBio.firstName + profileBio.lastName;
console.log(fullName);
console.log(profileBio.currentLocation.state);
const composition =
  "My name is" +
  profileBio.firstName +
  " " +
  profileBio.lastName +
  "i currently live in" +
  ", ";
profileBio.currentLocation.city +
  profileBio.currentLocation.state +
  profileBio.currentLocation.country +
  "My hubbies are" +
  profileBio.hubbies.join(", ");
("Thank you!!!");

console.log(composition);
