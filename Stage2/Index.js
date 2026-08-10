const form = document.getElementById("form");
const message = document.getElementById("message");
const errorMessage = document.getElementById("errorMsg");
const closeMessage = document.getElementById("closeMessage");



form.addEventListener("submit", function (e) {
   e.preventDefault();
   
   const phoneNo= document.getElementById("phone").value.trim();
   

   if ( phoneNo.length >= 10 && phoneNo.length <= 15) {
      errorMessage.innerText = ""
      message.classList.remove("hidden");
      message.classList.add("flex")

   } else {
      errorMessage.innerText = "Please enter a valid phone number"
   }

})


closeMessage.addEventListener("click", function () {
    message.classList.add("hidden");
});   