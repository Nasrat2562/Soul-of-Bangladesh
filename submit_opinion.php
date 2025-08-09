<?php
$conn = new mysqli("localhost", "root", "", "bd");
if ($conn->connect_error) die("Connection failed: " . $conn->connect_error);

$pm_name = $_POST['pm_name'];
$user_name = $_POST['user_name'];
$opinion = $_POST['opinion'];

$stmt = $conn->prepare("INSERT INTO pm_opinions (pm_name, user_name, opinion) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $pm_name, $user_name, $opinion);
$stmt->execute();
$stmt->close();
$conn->close();

header("Location: political.php");
exit();
?>