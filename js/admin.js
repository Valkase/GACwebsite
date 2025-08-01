// Check if admin is logged in
document.addEventListener("DOMContentLoaded", () => {
  checkAdminAccess()
  loadParticipants()
  loadSubmissions()
  loadStats()
})

function checkAdminAccess() {
  fetch("php/check_admin.php")
    .then((response) => response.json())
    .then((data) => {
      if (!data.success || !data.isAdmin) {
        alert("Admin access required")
        window.location.href = "login.html"
      }
    })
    .catch((error) => {
      console.error("Error:", error)
      window.location.href = "login.html"
    })
}

function showTab(tabName) {
  // Hide all tab contents
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.remove("active")
  })

  // Remove active class from all buttons
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.remove("active")
  })

  // Show selected tab
  document.getElementById(tabName).classList.add("active")
  event.target.classList.add("active")
}

function loadParticipants() {
  fetch("php/get_participants.php")
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        const tbody = document.getElementById("participantsBody")
        tbody.innerHTML = ""

        data.participants.forEach((participant) => {
          const row = document.createElement("tr")
          row.innerHTML = `
            <td>${participant.fullName}</td>
            <td>${participant.email}</td>
            <td>${participant.gradeLevel}</td>
            <td>${participant.schoolName}</td>
            <td>${participant.country}</td>
            <td>${new Date(participant.createdAt).toLocaleDateString()}</td>
          `
          tbody.appendChild(row)
        })
      }
    })
    .catch((error) => console.error("Error:", error))
}

function loadSubmissions() {
  fetch("php/get_admin_submissions.php")
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        const grid = document.getElementById("submissionsGrid")
        grid.innerHTML = ""

        data.submissions.forEach((submission) => {
          const item = document.createElement("div")
          item.className = "submission-item"
          item.innerHTML = `
            <h3>Stage ${submission.stageId}</h3>
            <p><strong>Student:</strong> ${submission.userName}</p>
            <p><strong>Email:</strong> ${submission.userEmail}</p>
            <p><strong>Submitted:</strong> ${new Date(submission.submittedAt).toLocaleDateString()}</p>
            <p><strong>Link:</strong> <a href="${submission.driveLink}" target="_blank" class="submission-link">View Submission</a></p>
          `
          grid.appendChild(item)
        })
      }
    })
    .catch((error) => console.error("Error:", error))
}

function getStageTitle(stageId) {
  const titles = {
    1: "Scientific Writing Challenge",
    2: "Educational Video",
    3: "Interactive Game",
    4: "Long-Form Questions",
    5: "MCQ Exam",
  }
  return titles[stageId] || `Stage ${stageId}`
}

function loadStats() {
  fetch("php/get_stats.php")
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        document.getElementById("totalParticipants").textContent = data.stats.totalParticipants
        document.getElementById("totalSubmissions").textContent = data.stats.totalSubmissions
        document.getElementById("avgScore").textContent = data.stats.avgScore
      }
    })
    .catch((error) => console.error("Error:", error))
}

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
