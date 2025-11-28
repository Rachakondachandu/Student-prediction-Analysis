document.addEventListener("DOMContentLoaded", () => {
  const selectedId = localStorage.getItem("selectedStudentId");
  const student = students.find(s => s.id === selectedId);
  if (!student) {
    document.getElementById("analysisData").innerHTML = "Student data not found!";
    return;
  }

  const total = student.java + student.os + student.ai + student.na;
  const average = (total / 4).toFixed(2);

  document.getElementById("analysisData").innerHTML = `
    <h3>${student.name}'s Performance</h3>
    <p><strong>Total Marks:</strong> ${total}</p>
    <p><strong>Average Marks:</strong> ${average}</p>
  `;

  const barCtx = document.getElementById("barChart").getContext("2d");
  new Chart(barCtx, {
    type: 'bar',
    data: {
      labels: ["Java", "OS", "AI", "Network Analysis"],
      datasets: [{
        label: "Marks",
        data: [student.java, student.os, student.ai, student.na],
        backgroundColor: ["#4caf50", "#2196f3", "#ff9800", "#f44336"]
      }]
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
    }
  });
  const attendanceCtx = document.getElementById("attendanceChart").getContext("2d");
new Chart(attendanceCtx, {
  type: 'bar',
  data: {
    labels: [`${student.name}'s Attendance`],
    datasets: [{
      label: 'Attendance (%)',
      data: [student.attendance],
      backgroundColor: '#42a5f5'
    }]
  },
  options: {
    indexAxis: 'y',
    scales: {
      x: {
        min: 0,
        max: 100,
        title: {
          display: true,
          text: 'Percentage'
        }
      }
    }
  }
});

});