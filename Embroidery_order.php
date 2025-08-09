
<?php
header('Content-Type: text/html; charset=utf-8');

// Database configuration
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "bd";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Database connection failed: " . $conn->connect_error);
}

// Set charset
$conn->set_charset("utf8mb4");

// Create e_order table if not exists (for embroidery)
$createTableSQL = "CREATE TABLE IF NOT EXISTS e_order (
    id INT(11) AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address TEXT NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    items TEXT NOT NULL,
    order_date DATETIME NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    delivery_date DATE DEFAULT NULL,
    special_notes TEXT DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4";

if (!$conn->query($createTableSQL)) {
    die("Error creating table: " . $conn->error);
}

// Process form data
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Sanitize inputs
    $name = $conn->real_escape_string($_POST['name'] ?? '');
    $phone = $conn->real_escape_string($_POST['phone'] ?? '');
    $address = $conn->real_escape_string($_POST['address'] ?? '');
    $payment = $conn->real_escape_string($_POST['payment'] ?? '');
    $cart_items = json_decode($_POST['cart_items'] ?? '[]', true);
    
    // Calculate total and prepare items
    $total = 0;
    $items = [];
    
    if (is_array($cart_items['items'] ?? null)) {
        foreach ($cart_items['items'] as $item) {
            $total += $item['price'] * $item['quantity'];
            $items[] = sprintf(
                "%s (%dx) - %.2f৳",
                $conn->real_escape_string($item['name']),
                (int)$item['quantity'],
                (float)$item['price']
            );
        }
    }
    
    $items_str = implode("\n", $items);
    
    // Insert order
    $sql = "INSERT INTO e_order (
                customer_name, phone, address, 
                payment_method, total_amount, items, order_date
            ) VALUES (?, ?, ?, ?, ?, ?, NOW())";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ssssds", $name, $phone, $address, $payment, $total, $items_str);
    
    if ($stmt->execute()) {
        $order_id = $stmt->insert_id;
        displaySuccessPage($order_id);
    } else {
        displayErrorPage();
    }
    
    $stmt->close();
} else {
    header("Location: embroidery.html");
    exit();
}

$conn->close();

function displaySuccessPage($order_id) {
    echo <<<HTML
    <!DOCTYPE html>
    <html lang="bn">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>অর্ডার সফল</title>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
        <style>
            body { font-family: 'Hind Siliguri', sans-serif; background-color: #f5f5f7; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; text-align: center; }
            .success-container { background-color: white; padding: 3rem; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); max-width: 500px; width: 90%; }
            .success-icon { color: #7c4dff; font-size: 5rem; margin-bottom: 1.5rem; animation: bounce 1s; }
            h1 { color: #7c4dff; margin-bottom: 1.5rem; font-size: 2rem; }
            p { margin-bottom: 1.5rem; color: #555; font-size: 1.1rem; line-height: 1.8; }
            .order-id { font-weight: bold; color: #7c4dff; font-size: 1.2rem; }
            .btn { display: inline-block; background-color: #7c4dff; color: white; padding: 1rem 2rem; text-decoration: none; border-radius: 5px; transition: all 0.3s; font-weight: 600; margin-top: 1rem; border: none; cursor: pointer; font-size: 1rem; font-family: 'Hind Siliguri', sans-serif; }
            .btn:hover { background-color: #5e35b1; transform: translateY(-3px); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
            @keyframes bounce { 0%, 20%, 50%, 80%, 100% {transform: translateY(0);} 40% {transform: translateY(-20px);} 60% {transform: translateY(-10px);} }
        </style>
    </head>
    <body>
        <div class="success-container">
            <div class="success-icon"><i class="fas fa-check-circle"></i></div>
            <h1>আপনার সূচিকর্মের অর্ডার সফলভাবে সম্পন্ন হয়েছে!</h1>
            <p>আপনার অর্ডার নম্বর: <span class="order-id">#{$order_id}</span></p>
            <p>আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব এবং আপনার সূচিকর্ম ডেলিভারি দেওয়া হবে। আমাদের সাথে থাকার জন্য ধন্যবাদ!</p>
            <button class="btn" onclick="window.location.href='embroidery.html'">হোম পেজে ফিরে যান</button>
        </div>
    </body>
    </html>
HTML;
}

function displayErrorPage() {
    echo <<<HTML
    <!DOCTYPE html>
    <html lang="bn">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ত্রুটি</title>
        <style>
            body { font-family: 'Hind Siliguri', sans-serif; background-color: #f5f5f7; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; text-align: center; }
            .error-container { background-color: white; padding: 3rem; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); max-width: 500px; width: 90%; }
            h1 { color: #ff5252; margin-bottom: 1.5rem; }
            p { margin-bottom: 1.5rem; color: #555; }
            .btn { display: inline-block; background-color: #ff5252; color: white; padding: 1rem 2rem; text-decoration: none; border-radius: 5px; transition: all 0.3s; font-weight: 600; }
            .btn:hover { background-color: #ff1744; }
        </style>
    </head>
    <body>
        <div class="error-container">
            <h1>ত্রুটি হয়েছে!</h1>
            <p>আপনার সূচিকর্মের অর্ডার প্রসেস করার সময় একটি সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন।</p>
            <a href="embroidery.html" class="btn">হোম পেজে ফিরে যান</a>
        </div>
    </body>
    </html>
HTML;
}
?>