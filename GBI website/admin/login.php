<?php
session_start();
header('Content-Type: application/json');

$data = json_decode(file_get_contents('php://input'), true);
$htpasswd_file = '.htpasswd';

// Check if the htpasswd file exists and is readable
if (!file_exists($htpasswd_file) || !is_readable($htpasswd_file)) {
    http_response_code(500);
    // Provide a generic error to the client, but you could log the specific issue
    echo json_encode(['success' => false, 'message' => 'Server configuration error.']);
    exit;
}

if (isset($data['username']) && isset($data['password'])) {
    $username = $data['username'];
    $password = $data['password'];

    $users = file($htpasswd_file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    $is_authenticated = false;

    foreach ($users as $user_line) {
        // Skip malformed lines that don't contain a colon
        if (strpos($user_line, ':') === false) {
            continue;
        }

        list($stored_user, $stored_pass_hash) = explode(':', $user_line, 2);

        if ($stored_user === $username) {
            // Use hash_equals for a timing-attack-safe comparison
            if (hash_equals($stored_pass_hash, crypt($password, $stored_pass_hash))) {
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