document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("messageText").value.trim();
  const result = document.getElementById("result");

  if (name === "" || email === "" || phone === "" || message === "") {
    alert("All fields must be filled!");
    return;
  }

  if (!email.includes("@")) {
    alert("Please enter a valid email!");
    return;
  }

  if (isNaN(phone)) {
    alert("Phone number must be numeric!");
    return;
  }

  result.innerHTML = `
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Message:</strong> ${message}</p>
  `;
});
