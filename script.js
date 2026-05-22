document.getElementById("bookingForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let service = document.getElementById("service").value;
  let date = document.getElementById("date").value;
  let message = document.getElementById("formMessage");

  if (name === "") {
    message.style.color = "red";
    message.textContent = "Please enter your full name.";
    return;
  }

  if (email === "") {
    message.style.color = "red";
    message.textContent = "Please enter your email.";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    message.style.color = "red";
    message.textContent = "Please enter a valid email address.";
    return;
  }

  if (phone === "") {
    message.style.color = "red";
    message.textContent = "Please enter your phone number.";
    return;
  }

  if (service === "") {
    message.style.color = "red";
    message.textContent = "Please select a service.";
    return;
  }

  if (date === "") {
    message.style.color = "red";
    message.textContent = "Please choose a preferred date.";
    return;
  }

  message.style.color = "green";
  message.textContent = "Thank you! Your booking request has been submitted successfully.";

  document.getElementById("bookingForm").reset();
});