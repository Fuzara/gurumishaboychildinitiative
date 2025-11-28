<?php
$data = json_decode(file_get_contents('php://input'), true);

if (isset($data['image'])) {
    $image_name = basename($data['image']);
    $file_path = 'uploads/' . $image_name;

    if (file_exists($file_path)) {
        if (unlink($file_path)) {
            echo "File deleted successfully.";
        } else {
            http_response_code(500);
            echo "Error deleting file.";
        }
    } else {
        http_response_code(404);
        echo "File not found.";
    }
} else {
    http_response_code(400);
    echo "Invalid request.";
}
?>