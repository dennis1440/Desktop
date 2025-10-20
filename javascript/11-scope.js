// scope determines how the value of a variable can be accessed
// Global scope
// Local scope

// Global scope variable can be accessed from any where in the code
let applicationOwner = "Dennis";

function updateName() {
  // local scope variable are only accessible within the block of code
  // where they exist or declared
  let myName = "Oyama";
}

function updatelocation() {
  let city = "Abuja";

  for (let t = 0; t < 4; t++) {
    console.log(t);
  }
}

for (let k = 0; k < 10; k++) {
  console.log(k);
}
