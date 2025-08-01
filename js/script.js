// Modal functions
function openModal(modalId) {
  document.getElementById(modalId).style.display = "block"
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = "none"
}

// Close modal when clicking outside
window.onclick = (event) => {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none"
  }
}

// Form submission handlers
document.addEventListener("DOMContentLoaded", () => {
  // Register form
  const registerForm = document.getElementById("registerForm")
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault()

      const formData = new FormData(this)

      fetch("php/register.php", {
        method: "POST",
        body: formData,
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.success) {
            alert("Registration successful! Please login.")
            window.location.href = "login.html"
          } else {
            alert("Registration failed: " + data.message)
          }
        })
        .catch((error) => {
          console.error("Error:", error)
          alert("Registration failed. Please try again.")
        })
    })
  }

  // Login form
  const loginForm = document.getElementById("loginForm")
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault()

      const formData = new FormData(this)

      fetch("php/login.php", {
        method: "POST",
        body: formData,
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.success) {
            if (data.user.isAdmin) {
              window.location.href = "admin.html"
            } else {
              window.location.href = "dashboard.html"
            }
          } else {
            alert("Login failed: " + data.message)
          }
        })
        .catch((error) => {
          console.error("Error:", error)
          alert("Login failed. Please try again.")
        })
    })
  }
})

// Logout function
function logout() {
  if (confirm("Are you sure you want to logout?")) {
    fetch("php/logout.php", {
      method: "POST",
    })
      .then(() => {
        window.location.href = "index.html"
      })
      .catch((error) => {
        console.error("Error:", error)
        window.location.href = "index.html"
      })
  }
}
