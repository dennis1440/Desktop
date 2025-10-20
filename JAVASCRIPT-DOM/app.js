// Dom selectors are ways we select different element on our website

//1. selecting an element by ID using document. getElementByID(element_id)
const BUY_CAR_BTN = document.getElementById("buy_car_btn");
console.log(BUY_CAR_BTN);
// 1b, selecting an element by it's ID using document.querySelector(#element_id)
const SUPPORT_BTH = document.querySelector("support_btn");
console.log(SUPPORT_BTN);

// 2. selecting multiple elements with the same classNames using document.getElementByClassName(element_class_name)
const PARAGRAPH_TEXT = document.getElementsByClassName("paragraph_text");
console.log(PARAGRAPH_TEXT);
// 2b. selecting multiple elements with the same classNames using document.queryselectorAll(.element_class_name)
const PARAGRAPH_TEXT_TWO = document.querySelectorAll(".paragraph_text");
console.log(PARAGRAPH_TEXT_TWO);

// 3.selecting multiple elements with the same tag using document.getElementByTagName(html_tag)
const HEADING_TAGS_LEVEL_TWO = document.getElementsByTagName("h2");
