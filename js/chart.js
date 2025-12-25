function renderLineChart(canvasId, labels, data) {
  const ctx = document.getElementById(canvasId).getContext('2d');
  // destroy previous chart if exists
  if (ctx._chart) {
    ctx._chart.destroy();
  }
  ctx._chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'KM',
        data,
        fill: true,
        tension: 0.2,
        backgroundColor: 'rgba(96,165,250,0.06)',
        borderColor: 'rgba(96,165,250,0.9)',
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      },
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });
}
