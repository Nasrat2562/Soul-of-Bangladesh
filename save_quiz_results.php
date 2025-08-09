<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Database configuration
$servername = "localhost";
$username = "root"; // Replace with your database username
$password = ""; // Replace with your database password
$dbname = "bd";   // Replace with your database name

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die(json_encode(['success' => false, 'error' => 'Connection failed: ' . $conn->connect_error]));
}

// Get POST data
$data = json_decode(file_get_contents('php://input'), true);

// Validate input
if (empty($data['score']) || empty($data['total_questions']) || empty($data['quiz_type'])) {
    echo json_encode(['success' => false, 'error' => 'Missing required fields']);
    exit;
}

// Sanitize inputs
$email = isset($data['email']) ? $conn->real_escape_string(filter_var($data['email'], FILTER_SANITIZE_EMAIL)) : null;
$score = intval($data['score']);
$total_questions = intval($data['total_questions']);
$quiz_type = $conn->real_escape_string($data['quiz_type']);
$date = date('Y-m-d H:i:s');

// Validate email if provided
if ($email && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'error' => 'Invalid email format']);
    exit;
}

// Prepare and bind
$stmt = $conn->prepare("INSERT INTO quiz_results (email, score, total_questions, quiz_type, date_taken) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("siiss", $email, $score, $total_questions, $quiz_type, $date);

// Execute and respond
if ($stmt->execute()) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'error' => $stmt->error]);
}

$stmt->close();
$conn->close();
?>