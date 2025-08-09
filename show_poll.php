<?php
// Connect to your DB
$conn = new mysqli("localhost", "root", "", "bd");

if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

// Get PM names and vote counts
$sql = "SELECT pm_name, COUNT(*) AS votes FROM pm_poll GROUP BY pm_name";
$result = $conn->query($sql);

$pmNames = [];
$voteCounts = [];

while ($row = $result->fetch_assoc()) {
  $pmNames[] = $row['pm_name'];
  $voteCounts[] = $row['votes'];
}

$conn->close();
?>

<!-- Chart Section -->
<div style="max-width: 700px; margin: 40px auto;">
  <h2 style="text-align:center;">📊 Poll Result: Best PM of Bangladesh</h2>
  <canvas id="pmPollChart"></canvas>
</div>

<!-- Chart.js CDN -->
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

<script>
  const ctx = document.getElementById('pmPollChart').getContext('2d');
  const chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: <?php echo json_encode($pmNames); ?>,
      datasets: [{
        label: 'Vote Count',
        data: <?php echo json_encode($voteCounts); ?>,
        backgroundColor: [
          '#2e7d32', '#b71c1c', '#1565c0', '#ff8f00', '#616161',
          '#009688', '#f44336', '#3f51b5', '#ff5722', '#4caf50',
          '#795548', '#607d8b'
        ],
        borderColor: '#00334d',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Votes'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Prime Ministers'
          }
        }
      },
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });
</script>
