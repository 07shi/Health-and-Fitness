// Scroll animation effect
const elements = document.querySelectorAll('.animate-up');
window.addEventListener('scroll', () => {
  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
});

// Login form redirect
const loginForm = document.getElementById("loginForm");
if (loginForm) {  // ✅ Only run on login page
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if (email && password) {
      // Optional: fade out effect
      document.querySelector(".form-card").classList.add("fade-out");
      setTimeout(() => {
        window.location.href = "home.html";
      }, 800); // wait for fade effect
    } else {
      alert("Please fill all fields!");
    }
  });
}
