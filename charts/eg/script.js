// ✅ This import works because of type="module" in HTML
import Chart from 'chart.js/auto';

// ── BAR CHART: Students per Dept ──
new Chart(document.getElementById('barChart'), {
  type: 'bar',
  data: {
    labels: ['CSE', 'IT', 'MECH', 'CIVIL', 'ENTC'],
    datasets: [{
      label: 'Students',
      data: [120, 100, 90, 60, 50],
      backgroundColor: ['#4f46e5','#10b981','#f59e0b','#ef4444','#8b5cf6'],
      borderRadius: 6
    }]
  },
  options: {
    plugins: { legend: { display: false } },
    scales: {  y: { beginAtZero: true } }
  }
});

// ── DOUGHNUT CHART: Attendance ──
new Chart(document.getElementById('doughnutChart'), {
  type: 'doughnut',
  data: {
    labels: ['Present', 'Absent', 'Leave'],
    datasets: [{
      data: [78, 14, 8],
      backgroundColor: ['#10b981', '#ef4444', '#f59e0b']
    }]
  },
  options: {
    plugins: { legend: { position: 'bottom' } }
  }
});

// ── LINE CHART: Weekly Trend ──
new Chart(document.getElementById('lineChart'), {
  type: 'line',
  data: {
    labels: ['Week 1','Week 2','Week 3','Week 4','Week 5','Week 6'],
    datasets: [
      { label:'CSE',  data:[70,73,75,72,78,76], borderColor:'#4f46e5', tension:0.4, fill:false },
      { label:'IT',   data:[65,68,70,74,71,72], borderColor:'#10b981', tension:0.4, fill:false },
      { label:'MECH', data:[60,62,61,65,63,65], borderColor:'#f59e0b', tension:0.4, fill:false }
    ]
  },
  options: {
    plugins: { legend: { position: 'bottom' } },
    scales: { y: { min: 40, max: 90 } }
  }
});