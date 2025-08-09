<?php
header('Content-Type: text/html; charset=utf-8');

// Enable error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Database configuration
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "bd";

try {
    // Create connection
    $conn = new PDO("mysql:host=$servername;dbname=$dbname;charset=utf8mb4", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Create table if not exists
    $conn->exec("CREATE TABLE IF NOT EXISTS s_orders (
        id INT(11) AUTO_INCREMENT PRIMARY KEY,
        customer_name VARCHAR(100) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        address TEXT NOT NULL,
        payment_method VARCHAR(50) NOT NULL,
        payment_number VARCHAR(50) DEFAULT NULL,
        total_amount DECIMAL(10,2) NOT NULL,
        items TEXT NOT NULL,
        order_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        status VARCHAR(20) DEFAULT 'pending',
        delivery_date DATE DEFAULT NULL,
        special_notes TEXT DEFAULT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
} catch(PDOException $e) {
    die(json_encode(['error' => "Database connection failed: " . $e->getMessage()]));
}

// Process form submission
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    try {
        // Validate required fields
        $required = ['name', 'phone', 'address', 'payment'];
        foreach ($required as $field) {
            if (empty($_POST[$field])) {
                throw new Exception("Required field '$field' is missing");
            }
        }

        // Sanitize inputs using modern methods
        $name = htmlspecialchars($_POST['name'] ?? '', ENT_QUOTES, 'UTF-8');
        $phone = preg_replace('/[^0-9]/', '', $_POST['phone'] ?? '');
        $address = htmlspecialchars($_POST['address'] ?? '', ENT_QUOTES, 'UTF-8');
        $payment = htmlspecialchars($_POST['payment'] ?? '', ENT_QUOTES, 'UTF-8');
        $delivery_date = $_POST['delivery_date'] ?? null;
        $special_notes = !empty($_POST['special_notes']) ? htmlspecialchars($_POST['special_notes'], ENT_QUOTES, 'UTF-8') : null;
        
        // Process cart items
        if (empty($_POST['cart_items'])) {
            throw new Exception("Cart data is missing");
        }

        $cart_items = json_decode($_POST['cart_items'], true);
        if (json_last_error() !== JSON_ERROR_NONE) {
            throw new Exception("Invalid cart data format");
        }

        if (!isset($cart_items['items']) || !is_array($cart_items['items']) || count($cart_items['items']) === 0) {
            throw new Exception("No items in cart");
        }

        $total = 0;
        $items = [];
        
        foreach ($cart_items['items'] as $index => $item) {
            // Validate item structure
            if (!isset($item['name'], $item['price'], $item['quantity'])) {
                throw new Exception("Item at position $index is missing required fields");
            }
            
            // Validate and sanitize numeric values
            $price = filter_var($item['price'], FILTER_VALIDATE_FLOAT, FILTER_FLAG_ALLOW_THOUSAND);
            $quantity = filter_var($item['quantity'], FILTER_VALIDATE_INT);
            
            if ($price === false || $quantity === false || $price <= 0 || $quantity <= 0) {
                throw new Exception("Invalid price or quantity for item: " . htmlspecialchars($item['name']));
            }
            
            $total += $price * $quantity;
            $items[] = sprintf(
                "%s (%dx) - ৳%.2f",
                htmlspecialchars($item['name'], ENT_QUOTES, 'UTF-8'),
                $quantity,
                $price
            );
        }
        
        $items_str = implode("\n", $items);
        
        // Payment details
        $payment_number = null;
        if ($payment !== 'cash' && !empty($_POST['payment_number'])) {
            $payment_number = preg_replace('/[^0-9]/', '', $_POST['payment_number']);
        }

        // Insert order
        $stmt = $conn->prepare("INSERT INTO s_orders (
            customer_name, phone, address, 
            payment_method, payment_number,
            total_amount, items, delivery_date, special_notes
        ) VALUES (:name, :phone, :address, :payment, :payment_number, 
                  :total, :items, :delivery_date, :special_notes)");
        
        $stmt->bindParam(':name', $name);
        $stmt->bindParam(':phone', $phone);
        $stmt->bindParam(':address', $address);
        $stmt->bindParam(':payment', $payment);
        $stmt->bindParam(':payment_number', $payment_number);
        $stmt->bindParam(':total', $total);
        $stmt->bindParam(':items', $items_str);
        $stmt->bindParam(':delivery_date', $delivery_date);
        $stmt->bindParam(':special_notes', $special_notes);
        
        $stmt->execute();
        
        // Success response
        $order_id = $conn->lastInsertId();
        displaySuccessPage($order_id);
        
    } catch (Exception $e) {
        error_log("Order processing error: " . $e->getMessage());
        displayErrorPage($e->getMessage());
    }
} else {
    header("Location: sharee.html");
    exit();
}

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
            body { font-family: 'Hind Siliguri', sans-serif; background-color: #f5f5f5; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; text-align: center; }
            .success-container { background-color: white; padding: 3rem; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); max-width: 500px; width: 90%; }
            .success-icon { color: #1a5d1a; font-size: 5rem; margin-bottom: 1.5rem; animation: bounce 1s; }
            h1 { color: #1a5d1a; margin-bottom: 1.5rem; font-size: 2rem; }
            p { margin-bottom: 1.5rem; color: #555; font-size: 1.1rem; line-height: 1.8; }
            .order-id { font-weight: bold; color: #fa7d09; font-size: 1.2rem; }
            .btn { display: inline-block; background-color: #1a5d1a; color: white; padding: 1rem 2rem; text-decoration: none; border-radius: 5px; transition: all 0.3s; font-weight: 600; margin-top: 1rem; border: none; cursor: pointer; font-size: 1rem; font-family: 'Hind Siliguri', sans-serif; }
            .btn:hover { background-color: #124212; transform: translateY(-3px); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
            @keyframes bounce { 0%, 20%, 50%, 80%, 100% {transform: translateY(0);} 40% {transform: translateY(-20px);} 60% {transform: translateY(-10px);} }
        </style>
    </head>
    <body>
        <div class="success-container">
            <div class="success-icon"><i class="fas fa-check-circle"></i></div>
            <h1>আপনার শাড়ির অর্ডার সফলভাবে সম্পন্ন হয়েছে!</h1>
            <p>আপনার অর্ডার নম্বর: <span class="order-id">#{$order_id}</span></p>
            <p>আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব এবং আপনার শাড়ি ডেলিভারি দেওয়া হবে। আমাদের সাথে থাকার জন্য ধন্যবাদ!</p>
            <button class="btn" onclick="window.location.href='sharee.html'">হোম পেজে ফিরে যান</button>
        </div>
    </body>
    </html>
HTML;
}

function displayErrorPage($message) {
    echo <<<HTML
    <!DOCTYPE html>
    <html lang="bn">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ত্রুটি</title>
        <style>
            body { font-family: 'Hind Siliguri', sans-serif; background-color: #f5f5f5; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; text-align: center; }
            .error-container { background-color: white; padding: 3rem; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); max-width: 500px; width: 90%; }
            h1 { color: #d32f2f; margin-bottom: 1.5rem; }
            p { margin-bottom: 1.5rem; color: #555; }
            .btn { display: inline-block; background-color: #d32f2f; color: white; padding: 1rem 2rem; text-decoration: none; border-radius: 5px; transition: all 0.3s; font-weight: 600; }
            .btn:hover { background-color: #b71c1c; }
        </style>
    </head>
    <body>
        <div class="error-container">
            <h1>ত্রুটি হয়েছে!</h1>
            <p>{$message}</p>
            <p>দয়া করে আবার চেষ্টা করুন বা আমাদের সাথে যোগাযোগ করুন।</p>
            <a href="sharee.html" class="btn">হোম পেজে ফিরে যান</a>
        </div>
    </body>
    </html>
HTML;
}
?>