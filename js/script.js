










let form = document.getElementById("contact-form");
let YourName = document.getElementById("YourName");
let YourEmail = document.getElementById("YourEmail");
let massage = document.getElementById("massage");



function showInput(input) {
  let formControl = input.parentElement;
  
  formControl.className = "content-form";
}


function showError(input, massage) {
  let formControl = input.parentElement;
  formControl.className = "content-form-error";
  let span = formControl.querySelector("span");
  span.innerText = massage;
}


form.addEventListener("submit", function (e) {

  let isVaild =true
 
  if (YourName.value.trim() === "") {
    console.log("ok");
      isVaild =false
    showError(YourName, "Your Name is required");
      isVaild =false
  } else {
    showInput(YourName);
  }
  if (YourEmail.value.trim() === "") {
  
    showError(YourEmail, "Your Email is required");
          isVaild =false

  } else {
    showInput(YourEmail);
  }
  if (massage.value.trim() === "") {
  
    showError(massage, "massage is required");
          isVaild =false

  } else {
    showInput(massage);
  }
  if(isVaild ==false){
    e.preventDefault()
  }
});
