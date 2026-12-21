document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const status = document.getElementById("formStatus");

  if (name) {
    status.textContent = `Thanks, ${name}! Your message has been received.`;
    this.reset();
  }
});
