function showStudentData() {
  const selectedId = document.getElementById("studentSelect").value;
  const student = students.find(s => s.id === selectedId);
  if (!student) return;

  const total = student.java + student.os + student.ai + student.na;
  const avg = total / 4;
  let feedback = "";

  if (avg >= 90) {
    feedback = "🌟 Best Performer! Keep it up!";
  } else if (avg < 50) {
    feedback = "😢 Better luck next time! You can do it!";
  } else {
    feedback = "👍 Doing good, aim higher!";
  }

  
  document.getElementById("studentDetails").innerHTML = `
  <h3>${student.name} (ID: ${student.id})</h3>
  <p><strong>Total Marks:</strong> ${total}</p>
  <p><strong>Average:</strong> ${avg.toFixed(2)}</p>
  <p><strong>Attendance:</strong> ${student.attendance}%</p>
  <p><strong>Feedback:</strong> ${feedback}</p>
`;


  renderCharts(student);

  // Update scores and progress bars
  document.getElementById("javaMark").textContent = student.java;
  document.getElementById("osMark").textContent = student.os;
  document.getElementById("aiMark").textContent = student.ai;
  document.getElementById("naMark").textContent = student.na;

  const overall = Math.round(avg);
  document.getElementById("overallMark").textContent = overall;

  document.getElementById("javaFill").style.width = `${student.java}%`;
  document.getElementById("osFill").style.width = `${student.os}%`;
  document.getElementById("aiFill").style.width = `${student.ai}%`;
  document.getElementById("naFill").style.width = `${student.na}%`;
  document.getElementById("overallFill").style.width = `${overall}%`;
}

function renderCharts(student) {
  const barCtx = document.getElementById("barChart").getContext("2d");
  new Chart(barCtx, {
    type: 'bar',
    data: {
      labels: ["Java", "OS", "AI", "Network Analysis"],
      datasets: [{
        label: `${student.name}'s Marks`,
        data: [student.java, student.os, student.ai, student.na],
        backgroundColor: ["#4caf50", "#2196f3", "#ff9800", "#f44336"]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });

  const pieCtx = document.getElementById("pieChart").getContext("2d");
  new Chart(pieCtx, {
    type: 'pie',
    data: {
      labels: ["Java", "OS", "AI", "Network Analysis"],
      datasets: [{
        data: [student.java, student.os, student.ai, student.na],
        backgroundColor: ["#4caf50", "#2196f3", "#ff9800", "#f44336"]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });
}

function goToAnalysis() {
  const selectedId = document.getElementById("studentSelect").value;
  if (selectedId) {
    localStorage.setItem("selectedStudentId", selectedId);
    window.location.href = "analysis.html";
  } else {
    alert("Please select a student.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("studentSelect");
  students.forEach(s => {
    const option = document.createElement("option");
    option.value = s.id;
    option.text = s.name;
    select.appendChild(option);
  });

  const id = localStorage.getItem("selectedStudentId");
  if (!id) return;

  const student = students.find(s => s.id === id);
  if (!student) return alert("Student not found");

  document.getElementById("javaScore").textContent = student.java;
  document.getElementById("osScore").textContent = student.os;
  document.getElementById("aiScore").textContent = student.ai;
  document.getElementById("naScore").textContent = student.na;

  const overall = Math.round((student.java + student.os + student.ai + student.na) / 4);
  document.getElementById("overallScore").textContent = overall;

  document.getElementById("javaFill").style.width = `${student.java}%`;
  document.getElementById("osFill").style.width = `${student.os}%`;
  document.getElementById("aiFill").style.width = `${student.ai}%`;
  document.getElementById("naFill").style.width = `${student.na}%`;
  document.getElementById("overallFill").style.width = `${overall}%`;
});