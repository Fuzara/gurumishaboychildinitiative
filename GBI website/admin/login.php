<?php
session_start();
header('Content-Type: application/json');

$data = json_decode(file_get_contents('php://input'), true);
$htpasswd_file = '.htpasswd';

if (isset($data['username']) && isset($data['password'])) {
    $username = $data['username'];
    $password = $data['password'];

    $users = file($htpasswd_file);
    $is_authenticated = false;

    foreach ($users as $user_line) {
        list($stored_user, $stored_pass_hash) = explode(':', trim($user_line));
        if ($stored_user === $username) {
            // The hash is Apache's MD5 variant
            if (crypt($password, $stored_pass_hash) === $stored_pass_hash) {
                $is_authenticated = true;
                break;
            }
        }
    }

    if ($is_authenticated) {
        $_SESSION['is_logged_in'] = true;
        echo json_encode(['success' => true]);
    } else {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Invalid credentials']);
    }
} else {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid request']);
}
?>