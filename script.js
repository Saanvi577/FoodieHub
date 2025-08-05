document.addEventListener("DOMContentLoaded", function () {
  // Add to cart buttons
  const cartButtons = document.querySelectorAll(".btn-outline-success");
  cartButtons.forEach(button => {
    button.addEventListener("click", () => {
      alert("Item added to cart!");
    });
  });

  // Smooth scroll
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      if (this.hash) {
        e.preventDefault();
        const target = document.querySelector(this.hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  // Order Now (special action)
  const orderLink = [...navLinks].find(link => link.textContent.includes("Order Now"));
  if (orderLink) {
    orderLink.addEventListener("click", () => {
      alert("Redirecting to order page!");
    });
  }

  // Login form logic
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      if (username === "admin" && password === "1234") {
        alert("Login successful!");
        window.location.href = "index.html";
      } else {
        alert("Invalid username or password.");
      }
    });
  }
});
