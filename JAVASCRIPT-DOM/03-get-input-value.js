const USER_NAME = document.getElementById("user_name");
const USER_PASSWORD = document.getElementById("user_password");
const USER_DATE_OF_BIRTH = document.getElementById("user_dob");
const REGISTER_USER_BTN = document.getElementById("register_btn");

function handleUserRegistration(event) {
  event.preventDefault();
  if (USER_NAME.value === "") {
    return alert("Please Enter Your Name");
  }
  if (USER_PASSWORD.value === "") {
    return alert("please Enter Your Password");
  }
  if (USER_DATE_OF_BIRTH === "") {
    return alert("Please Enter Your dob");
  }

  console.log(USER_NAME.value);
  console.log(USER_PASSWORD.value);
  console.log(USER_DATE_OF_BIRTH.value);
}

REGISTER_USER_BTN.addEventListener("click", handleUserRegistration);
