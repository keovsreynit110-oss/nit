// ===== Basic Website JavaScript =====

// Show a welcome alert when the page loads
window.onload = function() {
  alert("Welcome to My Website!");
};

// Toggle dark mode when a button is clicked
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

// Change text when a button is clicked
function showMessage() {
  const msg = document.getElementById("message");
  msg.innerText = "🎉 You clicked the button!";
  msg.style.color = "green";
}