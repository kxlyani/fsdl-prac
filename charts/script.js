new Chart(document.getElementById("barChart"), {
  type: "bar",
  data: {
    labels: ["comp", "mech", "entc", "it"],
    datasets: [
      {
        label: "students",
        data: [10, 30, 20, 40],
        backgroundColor: ["yellow", "red", "blue", "green"],
        borderRadius: 4,
      },
    ],
  },
  options: {
    plugins: { legend: { display: false } },
    // scales: { y: { beginAtZero: true } },
  },
});

new Chart(document.getElementById("doughnutChart"), {
  type: "doughnut",
  data: {
    labels: ["above 75%", "below 75%", "below 50%", "below 30%"],
    datasets: [
      {
        label: "Attendance data",
        data: [70, 14, 19, 20],
        backgroundColor: ["blue", "yellow", "red", "grey"],
      },
    ],
  },
  options: {
    plugins: {
      legend: {
        position: "bottom",
      },
      tooltip: {
        callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.raw}%` },
      },
    },
  },
});

new Chart(document.getElementById("lineChart"), {
    type: 'line',
    data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
        datasets: [
            {
                label: "CSE",
                data: [30, 10, 40, 18, 40],
                borderColor: 'red',
            },
            {
                label: "IT",
                data: [30, 60, 70, 28, 90],
                borderColor: 'green',
            },
            {
                label: "ENTC",
                data: [36, 11, 45, 19, 20],
                borderColor: 'blue',
            },
            {
                label: "MECH",
                data: [71, 50, 70, 38, 80],
                borderColor: 'yellow',
            },
        ]
    }
    
})