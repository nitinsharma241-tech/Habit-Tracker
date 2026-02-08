let habitChart = null;

function initGraph() {
    const canvas = document.getElementById('habitChart');
    
    if (!canvas) {
        
        setTimeout(initGraph, 100);
        return;
    }

    const ctx = canvas.getContext('2d');
    const weekLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    if (habitChart) {
        habitChart.destroy();
    }

    // Chart.js initialization
    habitChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: weekLabels,
            datasets: [{
                label: 'Habits Completed',
                data: calculateWeeklyProgress(),
                backgroundColor: '#06b6d4',
                borderRadius: 8,
                barThickness: 20
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { 
                    beginAtZero: true, 
                    suggestedMax: 5,
                    grid: { color: '#2d3748' },
                    ticks: { color: '#94a3b8', stepSize: 1 }
                },
                x: { 
                    grid: { display: false },
                    ticks: { color: '#94a3b8' }
                }
            }
        }
    });
}

function calculateWeeklyProgress() {
    let counts = [0, 0, 0, 0, 0, 0, 0];
    
    const data = JSON.parse(localStorage.getItem('habitProData')) || [];
    data.forEach(h => {
        if (h.weekLog) {
            h.weekLog.forEach((done, index) => {
                if (done) counts[index]++;
            });
        }
    });
    return counts;
}

function updateGraph() {
    if (habitChart) {
        habitChart.data.datasets[0].data = calculateWeeklyProgress();
        habitChart.update();
    } else {
        initGraph();
    }
}


window.onload = initGraph;