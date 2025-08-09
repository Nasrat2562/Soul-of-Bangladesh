<?php
$conn = new mysqli("localhost", "root", "", "bd");
if ($conn->connect_error) die("Connection failed: " . $conn->connect_error);

$result = $conn->query("SELECT * FROM pm_opinions ORDER BY id DESC");
echo "<h2>User Opinions</h2>";
echo "<ul>";
while($row = $result->fetch_assoc()) {
    echo "<li><strong>" . htmlspecialchars($row['user_name']) . "</strong> on <em>" . $row['pm_name'] . "</em>:<br>" . nl2br(htmlspecialchars($row['opinion'])) . "</li><br>";
}
echo "</ul>";

$conn->close();
?>
