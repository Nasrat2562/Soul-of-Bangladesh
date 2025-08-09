<?php
header('Content-Type: text/html; charset=utf-8');

// Database configuration
$db_config = [
    'servername' => 'localhost',
    'username' => 'root',
    'password' => '',
    'dbname' => 'bd',
    'charset' => 'utf8mb4'
];

// Create connection
try {
    $conn = new mysqli(
        $db_config['servername'],
        $db_config['username'],
        $db_config['password'],
        $db_config['dbname']
    );
    
    // Check connection
    if ($conn->connect_error) {
        throw new Exception("Database connection failed: " . $conn->connect_error);
    }
    
    // Set charset
    $conn->set_charset($db_config['charset']);

    // Create table if not exists
    $createTableSQL = "CREATE TABLE IF NOT EXISTS pottery_order (
        id INT(11) AUTO_INCREMENT PRIMARY KEY,
        customer_name VARCHAR(100) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        address TEXT NOT NULL,
        payment_method VARCHAR(50) NOT NULL,
        payment_number VARCHAR(20) DEFAULT NULL,
        payment_pin VARCHAR(10) DEFAULT NULL,
        transaction_id VARCHAR(50) DEFAULT NULL,
        total_amount DECIMAL(10,2) NOT NULL,
        items TEXT NOT NULL,
        order_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        delivery_date DATE NOT NULL,
        special_notes TEXT DEFAULT NULL,
        status ENUM('pending','processing','completed','cancelled') DEFAULT 'pending',
        INDEX (status),
        INDEX (order_date)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4";

    if (!$conn->query($createTableSQL)) {
        throw new Exception("Error creating table: " . $conn->error);
    }

    // Process form data
    if ($_SERVER["REQUEST_METHOD"] == "POST") {
        // Sanitize inputs
        $input_fields = [
            'name' => FILTER_SANITIZE_STRING,
            'phone' => FILTER_SANITIZE_STRING,
            'address' => FILTER_SANITIZE_STRING,
            'payment' => FILTER_SANITIZE_STRING,
            'delivery_date' => FILTER_SANITIZE_STRING,
            'special_notes' => FILTER_SANITIZE_STRING,
            'payment_number' => FILTER_SANITIZE_STRING,
            'payment_pin' => FILTER_SANITIZE_STRING,
            'transaction_id' => FILTER_SANITIZE_STRING
        ];
        
        $inputs = filter_input_array(INPUT_POST, $input_fields);
        
        // Validate required fields
        $required = ['name', 'phone', 'address', 'payment'];
        foreach ($required as $field) {
            if (empty($inputs[$field])) {
                throw new Exception("Required field '$field' is missing");
            }
        }

        // Process cart items
        $cart_items = json_decode($_POST['cart_items'] ?? '[]', true);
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
        $stmt = $conn->prepare("INSERT INTO pottery_order (
            customer_name, phone, address, payment_method,
            payment_number, payment_pin, transaction_id,
            total_amount, items, delivery_date, special_notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        
        $stmt->bind_param(
            "sssssssdsss",
            $inputs['name'],
            $inputs['phone'],
            $inputs['address'],
            $inputs['payment'],
            $inputs['payment_number'],
            $inputs['payment_pin'],
            $inputs['transaction_id'],
            $total,
            $items_str,
            $inputs['delivery_date'],
            $inputs['special_notes']
        );

        if ($stmt->execute()) {
            displaySuccessPage($stmt->insert_id);
        } else {
            throw new Exception("Error saving order: " . $stmt->error);
        }
        
        $stmt->close();
    } else {
        header("Location: pottery.html");
        exit();
    }
} catch (Exception $e) {
    error_log($e->getMessage());
    displayErrorPage();
} finally {
    if (isset($conn)) {
        $conn->close();
    }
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
            body { 
                font-family: 'Hind Siliguri', sans-serif; 
                background-color: #efebe9; 
                display: flex; 
                justify-content: center; 
                align-items: center; 
                height: 100vh; 
                margin: 0; 
                text-align: center; 
            }
            .success-container { 
                background-color: white; 
                padding: 3rem; 
                border-radius: 10px; 
                box-shadow: 0 10px 30px rgba(0,0,0,0.1); 
                max-width: 500px; 
                width: 90%; 
            }
            .success-icon { 
                color: #5d4037; 
                font-size: 5rem; 
                margin-bottom: 1.5rem; 
                animation: bounce 1s; 
            }
            h1 { 
                color:rgb(93, 68, 55); 
                margin-bottom: 1.5rem; 
                font-size: 2rem; 
            }
            p { 
                margin-bottom: 1.5rem; 
                color: #555; 
                font-size: 1.1rem; 
                line-height: 1.8; 
            }
            .order-id { 
                font-weight: bold; 
                color:rgb(141, 118, 99); 
                font-size: 1.2rem; 
            }
            .btn { 
                display: inline-block; 
                background-color:rgb(75, 93, 55); 
                color: white; 
                padding: 1rem 2rem; 
                text-decoration: none; 
                border-radius: 5px; 
                transition: all 0.3s; 
                font-weight: 600; 
                margin-top: 1rem; 
                border: none; 
                cursor: pointer; 
                font-size: 1rem; 
                font-family: 'Hind Siliguri', sans-serif; 
            }
            .btn:hover { 
                background-color:rgb(39, 62, 35); 
                transform: translateY(-3px); 
                box-shadow: 0 5px 15px rgba(0,0,0,0.1); 
            }
            @keyframes bounce { 
                0%, 20%, 50%, 80%, 100% {transform: translateY(0);} 
                40% {transform: translateY(-20px);} 
                60% {transform: translateY(-10px);} 
            }
        </style>
    </head>
    <body>
        <div class="success-container">
            <div class="success-icon"><i class="fas fa-check-circle"></i></div>
            <h1>আপনার বাঁশ ও বেতের শিল্পের অর্ডার সফলভাবে সম্পন্ন হয়েছে!</h1>
            <p>আপনার অর্ডার নম্বর: <span class="order-id">#{$order_id}</span></p>
            <p>আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব এবং আপনার পণ্য ডেলিভারি দেওয়া হবে। আমাদের সাথে থাকার জন্য ধন্যবাদ!</p>
            <button class="btn" onclick="window.location.href='cane.html'">হোম পেজে ফিরে যান</button>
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
            body { 
                font-family: 'Hind Siliguri', sans-serif; 
                background-color: #efebe9; 
                display: flex; 
                justify-content: center; 
                align-items: center; 
                height: 100vh; 
                margin: 0; 
                text-align: center; 
            }
            .error-container { 
                background-color: white; 
                padding: 3rem; 
                border-radius: 10px; 
                box-shadow: 0 10px 30px rgba(0,0,0,0.1); 
                max-width: 500px; 
                width: 90%; 
            }
            h1 { 
                color:rgb(211, 118, 47); 
                margin-bottom: 1.5rem; 
            }
            p { 
                margin-bottom: 1.5rem; 
                color: #555; 
            }
            .btn { 
                display: inline-block; 
                background-color:rgb(211, 118, 47); 
                color: white; 
                padding: 1rem 2rem; 
                text-decoration: none; 
                border-radius: 5px; 
                transition: all 0.3s; 
                font-weight: 600; 
            }
            .btn:hover { 
                background-color:rgb(183, 100, 28); 
            }
        </style>
    </head>
    <body>
        <div class="error-container">
            <h1>ত্রুটি হয়েছে!</h1>
            <p>আপনার বাঁশ ও বেতের শিল্পের অর্ডার প্রসেস করার সময় একটি সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন।</p>
            <a href="cane.html" class="btn">হোম পেজে ফিরে যান</a>
        </div>
    </body>
    </html>
HTML;
}
?>