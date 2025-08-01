// Load user data and submissions on page load
document.addEventListener("DOMContentLoaded", () => {
  loadUserData()
  loadSubmissions()
})

// Load user data
function loadUserData() {
  fetch("php/get_user_data.php")
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        document.getElementById("userName").textContent = data.user.name
      } else {
        window.location.href = "login.html"
      }
    })
    .catch((error) => {
      console.error("Error:", error)
      window.location.href = "login.html"
    })
}

// Load submissions
function loadSubmissions() {
  fetch("php/get_submissions.php")
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        updateStats(data.stats)
        updateSubmissionStatus(data.submissions)
      }
    })
    .catch((error) => {
      console.error("Error:", error)
    })
}

// Update stats
function updateStats(stats) {
  document.getElementById("totalPoints").textContent = stats.totalPoints || 0
  document.getElementById("completedStages").textContent = (stats.completedStages || 0) + "/5"
}

// Update submission status
function updateSubmissionStatus(submissions) {
  submissions.forEach((submission) => {
    const statusElement = document.getElementById("status-" + submission.stageId)
    if (statusElement) {
      statusElement.className = "submission-status success"
      statusElement.textContent = "Submitted on " + new Date(submission.submittedAt).toLocaleDateString()
    }
  })
}

// Submit stage
function submitStage(event, stageId) {
  event.preventDefault()

  const form = event.target
  const formData = new FormData(form)
  formData.append("stageId", stageId)

  fetch("php/submit_stage.php", {
    method: "POST",
    body: formData,
  })
    .then((response) => response.json())
    .then((data) => {
      const statusElement = document.getElementById("status-" + stageId)
      if (data.success) {
        statusElement.className = "submission-status success"
        statusElement.textContent = "Submission successful!"
        form.reset()
        loadSubmissions() // Reload to update stats
      } else {
        statusElement.className = "submission-status error"
        statusElement.textContent = "Error: " + data.message
      }
    })
    .catch((error) => {
      console.error("Error:", error)
      const statusElement = document.getElementById("status-" + stageId)
      statusElement.className = "submission-status error"
      statusElement.textContent = "Submission failed. Please try again."
    })
}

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
