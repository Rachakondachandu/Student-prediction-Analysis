function login() {
  const id = document.getElementById("studentId").value;
  if (/^\d{6}$/.test(id)) {
    localStorage.setItem("studentId", id);
    window.location.href = "dashboard.html";
  } else {
    alert("Please enter a valid 6-digit ID.");
  }
}