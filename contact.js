let submitButton = document.getElementById("submit-button");

let contactPage = document.getElementById("contact-page");

submitButton.addEventListener("click", function (event) {
  event.preventDefault();

  contactPage.innerHTML = "<p>Thank you for your message</p>";

  contactPage.querySelector("p").style.fontSize = "24px";
});
