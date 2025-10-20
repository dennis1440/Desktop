// Steps to assign a function to an html element
// 1. target the element in the dom
// 2. create the function you want the targeted element to perform
// 3. listen for an event on the element.
// 4. run that function when the event happens on the element

//1. target the element
const BUY_CAR_BTN = document.querySelector("#buy_car_btn");
const SUPPORT_BTN = document.querySelector("#support_btn");
const FILTER_CARS_BTN = document.querySelector("#filter_cars_btn");

console.log(BUY_CAR_BTN);
// 2. create the function
function handleCarPurchase() {
  return alert("thank you for your purchase. your car will be delivered soon");
}
function handlecarsfilter() {
  return alert("We have 400 trucks available");
}

// 3. Listen for a click event on the element and perform the handlecarpurchase function

// const handleCarsFilter = () => {
// }

BUY_CAR_BTN.addEventListener("click", handleCarPurchase);
SUPPORT_BTN.addEventListener("mouseover", handlecustomersupport);

FILTER_CARS_BTN.addEventListener("click", () => {
  return alert("We have 400 trucks available");
});

const CONTACT_SUPPORT_BTN = document.querySelector("#support_btn");
console.log(CONTACT_SUPPORT_BTN);
function handlecontactsupport() {
  return alert("thank you for contacting. someone will reach out to you soon");
}
CONTACT_SUPPORT_BTN.addEventListener("mouseover", handlecontactsupport);
