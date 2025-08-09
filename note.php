<!DOCTYPE html>
<html lang="bn">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ভ্রমণ নোট</title>
    <style>
        body {
            font-family: 'SolaimanLipi', Arial, sans-serif;
            line-height: 1.6;
            margin: 0;
            padding: 20px;
            background-color: #f5f5f5;
            color: #333;
        }
        
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
        
        h1 {
            color: #2c3e50;
            text-align: center;
            margin-bottom: 30px;
        }
        
        .note-form {
            margin-bottom: 30px;
            padding: 20px;
            background: #f9f9f9;
            border-radius: 5px;
        }
        
        .form-group {
            margin-bottom: 15px;
        }
        
        label {
            display: block;
            margin-bottom: 5px;
            font-weight: bold;
        }
        
        input[type="text"],
        textarea,
        select {
            width: 100%;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-family: inherit;
        }
        
        textarea {
            height: 150px;
            resize: vertical;
        }
        
        button {
            background: #3498db;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 16px;
        }
        
        button:hover {
            background: #2980b9;
        }
        
        .notes-list {
            margin-top: 30px;
        }
        
        .note-item {
            background: white;
            border: 1px solid #ddd;
            border-radius: 5px;
            padding: 15px;
            margin-bottom: 15px;
            position: relative;
        }
        
        .note-title {
            font-size: 20px;
            margin-top: 0;
            color: #2c3e50;
        }
        
        .note-date {
            color: #7f8c8d;
            font-size: 14px;
        }
        
        .note-location {
            display: inline-block;
            background: #e74c3c;
            color: white;
            padding: 3px 8px;
            border-radius: 3px;
            font-size: 14px;
            margin-bottom: 10px;
        }
        
        .delete-btn {
            position: absolute;
            top: 15px;
            right: 15px;
            background: #e74c3c;
            color: white;
            border: none;
            padding: 5px 10px;
            border-radius: 3px;
            cursor: pointer;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>ভ্রমণ নোট</h1>
        
        <!-- Note Form -->
        <form class="note-form" method="post" action="">
            <div class="form-group">
                <label for="title">শিরোনাম:</label>
                <input type="text" id="title" name="title" required>
            </div>
            
            <div class="form-group">
                <label for="location">স্থান:</label>
                <select id="location" name="location" required>
                    <option value="">একটি স্থান নির্বাচন করুন</option>
                    <option value="রাঙামাটি">রাঙামাটি</option>
                    <option value="বান্দরবান">বান্দরবান</option>
                    <option value="খাগড়াছড়ি">খাগড়াছড়ি</option>
                    <option value="কেওক্রাডং">কেওক্রাডং</option>
                    <option value="নীলগিরি">নীলগিরি</option>
                    <option value="অন্যান্য">অন্যান্য</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="note">নোট:</label>
                <textarea id="note" name="note" required></textarea>
            </div>
            
            <button type="submit" name="submit">নোট সংরক্ষণ করুন</button>
        </form>
        
        <!-- Notes List -->
        <div class="notes-list">
            <h2>আপনার ভ্রমণ নোটসমূহ</h2>
            
            <?php
            // Database connection (replace with your credentials)
            $servername = "localhost";
            $username = "username";
            $password = "password";
            $dbname = "travel_notes";
            
            try {
                $conn = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
                $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
                
                // Create table if not exists
                $conn->exec("CREATE TABLE IF NOT EXISTS notes (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    title VARCHAR(255) NOT NULL,
                    location VARCHAR(100) NOT NULL,
                    note TEXT NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )");
                
                // Handle form submission
                if (isset($_POST['submit'])) {
                    $title = $_POST['title'];
                    $location = $_POST['location'];
                    $note = $_POST['note'];
                    
                    $stmt = $conn->prepare("INSERT INTO notes (title, location, note) VALUES (:title, :location, :note)");
                    $stmt->bindParam(':title', $title);
                    $stmt->bindParam(':location', $location);
                    $stmt->bindParam(':note', $note);
                    $stmt->execute();
                    
                    echo "<script>alert('নোট সফলভাবে সংরক্ষণ করা হয়েছে!');</script>";
                }
                
                // Handle delete request
                if (isset($_GET['delete'])) {
                    $id = $_GET['delete'];
                    $stmt = $conn->prepare("DELETE FROM notes WHERE id = :id");
                    $stmt->bindParam(':id', $id);
                    $stmt->execute();
                    
                    echo "<script>alert('নোট ডিলিট করা হয়েছে!');</script>";
                    echo "<script>window.location.href = 'note.php';</script>";
                }
                
                // Display all notes
                $stmt = $conn->query("SELECT * FROM notes ORDER BY created_at DESC");
                $notes = $stmt->fetchAll();
                
                if (count($notes) > 0) {
                    foreach ($notes as $note) {
                        echo '<div class="note-item">';
                        echo '<span class="note-location">' . htmlspecialchars($note['location']) . '</span>';
                        echo '<h3 class="note-title">' . htmlspecialchars($note['title']) . '</h3>';
                        echo '<p>' . nl2br(htmlspecialchars($note['note'])) . '</p>';
                        echo '<span class="note-date">' . date('d F Y, h:i A', strtotime($note['created_at'])) . '</span>';
                        echo '<a href="note.php?delete=' . $note['id'] . '" class="delete-btn" onclick="return confirm(\'আপনি কি নিশ্চিত?\')">ডিলিট</a>';
                        echo '</div>';
                    }
                } else {
                    echo '<p>আপনার কোন নোট নেই। উপরের ফর্ম ব্যবহার করে একটি নোট তৈরি করুন।</p>';
                }
                
            } catch(PDOException $e) {
                // For demo purposes, we'll use session storage if DB connection fails
                session_start();
                
                // Handle form submission (session storage)
                if (isset($_POST['submit'])) {
                    $_SESSION['notes'][] = [
                        'title' => $_POST['title'],
                        'location' => $_POST['location'],
                        'note' => $_POST['note'],
                        'created_at' => date('Y-m-d H:i:s')
                    ];
                    
                    echo "<script>alert('নোট সফলভাবে সংরক্ষণ করা হয়েছে!');</script>";
                }
                
                // Handle delete request (session storage)
                if (isset($_GET['delete'])) {
                    $id = $_GET['delete'];
                    if (isset($_SESSION['notes'][$id])) {
                        unset($_SESSION['notes'][$id]);
                    }
                    
                    echo "<script>alert('নোট ডিলিট করা হয়েছে!');</script>";
                    echo "<script>window.location.href = 'note.php';</script>";
                }
                
                // Display all notes (session storage)
                if (isset($_SESSION['notes']) && count($_SESSION['notes']) > 0) {
                    $notes = array_reverse($_SESSION['notes']);
                    foreach ($notes as $id => $note) {
                        echo '<div class="note-item">';
                        echo '<span class="note-location">' . htmlspecialchars($note['location']) . '</span>';
                        echo '<h3 class="note-title">' . htmlspecialchars($note['title']) . '</h3>';
                        echo '<p>' . nl2br(htmlspecialchars($note['note'])) . '</p>';
                        echo '<span class="note-date">' . date('d F Y, h:i A', strtotime($note['created_at'])) . '</span>';
                        echo '<a href="note.php?delete=' . $id . '" class="delete-btn" onclick="return confirm(\'আপনি কি নিশ্চিত?\')">ডিলিট</a>';
                        echo '</div>';
                    }
                } else {
                    echo '<p>আপনার কোন নোট নেই। উপরের ফর্ম ব্যবহার করে একটি নোট তৈরি করুন।</p>';
                    echo '<p style="color:red;">ডাটাবেস সংযোগ ব্যর্থ: ' . $e->getMessage() . ' (সেশন স্টোরেজ ব্যবহার করা হচ্ছে)</p>';
                }
            }
            ?>
        </div>
    </div>
</body>
</html>