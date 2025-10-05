// script.js

const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  clearErrors();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  let valid = true;

  if (username.length < 3) {
    showError("usernameError", "Username must be at least 3 characters");
    valid = false;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    showError("emailError", "Enter a valid email");
    valid = false;
  }

  if (password.length < 6) {
    showError("passwordError", "Password must be at least 6 characters");
    valid = false;
  }

  if (password !== confirmPassword) {
    showError("confirmPasswordError", "Passwords do not match");
    valid = false;
  }

  if (valid) {
    alert("Form submitted successfully!");
    // form.submit(); // Uncomment to actually submit
  }
});

function showError(id, message) {
  const el = document.getElementById(id);
  el.textContent = message;
  el.style.display = "block";
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(el => {
    el.textContent = "";
    el.style.display = "none";
  });
}

// Password Strength Checker
document.getElementById("password").addEventListener("input", function () {
  const strengthEl = document.getElementById("passwordStrength");
  const password = this.value;

  const strongRegex = /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&+=!]).{8,}/;
  const mediumRegex = /(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}/;

  if (strongRegex.test(password)) {
    strengthEl.textContent = "Strength: Strong";
    strengthEl.className = "strength-strong";
  } else if (mediumRegex.test(password)) {
    strengthEl.textContent = "Strength: Medium";
    strengthEl.className = "strength-medium";
  } else {
    strengthEl.textContent = "Strength: Weak";
    strengthEl.className = "strength-weak";
  }
});
