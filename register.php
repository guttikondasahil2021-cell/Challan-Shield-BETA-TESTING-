<?php
session_start();
include 'connect.php';

// Tell the browser we are sending JSON data back
header('Content-Type: application/json');

$action = $_POST['action'] ?? '';

// --- SIGN UP LOGIC ---
if ($action === 'signup') {
    $fullName = $conn->real_escape_string($_POST['fullName']);
    $email = $conn->real_escape_string($_POST['email']);
    $password = md5($_POST['password']); // Encrypt password

    // Check if email already exists
    $checkQuery = "SELECT * FROM users WHERE email='$email'";
    $result = $conn->query($checkQuery);

    if ($result->num_rows > 0) {
        echo json_encode(["status" => "error", "message" => "Email already exists!"]);
    } else {
        $insertQuery = "INSERT INTO users (fullName, email, password) VALUES ('$fullName', '$email', '$password')";
        if ($conn->query($insertQuery) === TRUE) {
            echo json_encode(["status" => "success"]);
        } else {
            echo json_encode(["status" => "error", "message" => "Database error."]);
        }
    }
    exit();
}

// --- SIGN IN LOGIC ---
if ($action === 'signin') {
    $email = $conn->real_escape_string($_POST['email']);
    $password = md5($_POST['password']);

    $sql = "SELECT * FROM users WHERE email='$email' AND password='$password'";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        $row = $result->fetch_assoc();
        $_SESSION['email'] = $row['email'];
        $_SESSION['fullName'] = $row['fullName'];
        echo json_encode(["status" => "success"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Incorrect Email or Password."]);
    }
    exit();
}

echo json_encode(["status" => "error", "message" => "Invalid request."]);
?>