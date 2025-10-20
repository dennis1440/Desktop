console.log("hi");

// [1, 2, 3, 4, 5, 6, 7, 9, 10];

// [2, 4, 6, 8, 10, 12, 14, 16, 18, 20];

// Given an array, return each in the value in the array in multiple of two

// example multiplesOfTwo([1, 3, 4, 5]) return [2, 6, 8, 10]
// examplesOfTwo([20, 10, 100, 5, 12]) return [40, 20, 200, 10, 24]

// Approach one using for loop
function multiplesOfTwo(arrOfNums) {
  let updateArr = [];
  for (let i = 0; i < arrOfNums.length; i++) {
    const num = arrOfNums[i] * 2;
    updateArr.push(num);
  }
  return updateArr;
}
// ******

console.log(multiplesOfTwo([1, 2, 3, 4, 5]));
console.log(multiplesOfTwo([24, 2]));
console.log(multiplesOfTwo([32, 43, 65, 78, 90, 100, 56, 12]));

// Approach two using array.map() method
function multiplesOfThree(arrOfNums) {
  let result = arrOfNums.map((item) => item * 3);
  return result;
}
console.log(multiplesOfThree([1, 2, 3, 4, 5, 6, 7]));
console.log(multiplesOfThree([10, 20, 30, 40]));

const phoneDatabase = [
  { phone_name: "Iphone 6", phone_price: 400000, phone_space: "256gig" },
  { phone_name: "Itel xyz", phone_price: 20000, phone_space: "32gig" },
  { phone_name: "Samsung z10", phone_price: 5000, phone_space: "16gig" },
  { phone_name: "Iphone 16 pro", phone_price: 200, phone_space: "1tb" },
  { phone_name: "Techno pop 3", phone_price: 4000, phone_space: "32gig" },
];

// console.log(phoneDatabase[0].phone_name === "Iphone 6");

// function getPhoneDetailsByName(phone_name) {
//   for (let i = 0; i < phoneDatabase.length; i++) {
//     if (phoneDatabase[i].phone_name === phone_name) {
//       return phoneDatabase[i];
//     }
//   }
//   return "sorry phone not available in stock";
// }

//using array,find() to retrieve a single item in an array
function getPhoneDetailsByName(phone_name) {
  const result = getPhoneData.find((item) => item.phone_name === phone_name);
  if (result === undefined) {
    return "Sorry phone not available";
  } else {
    return result;
  }
}

console.log(getPhoneDetailsByName("Techno pop 3"));
console.log(getPhoneDetailsByName("samsung fold"));

// using array.filter() to retrive all the items that meets a condition
function getAllThePhoneInStock() {
  const result = phoneDatabase.filter((item) => item.instock === true);

  if (result.length === 0) {
    return "Sorry all items are out of stock";
  } else {
    return result;
  }
}

cconsole.log(getAllThePhoneInStock());
