// Handle form submission
document.getElementById("planForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("✅ Your Sales & Marketing Plan request has been submitted!");
    this.reset();
  });