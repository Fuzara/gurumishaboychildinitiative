<?php
session_start();
header('Content-Type: application/json');

// Check if the user is authenticated
if (!isset($_SESSION['is_logged_in']) || $_SESSION['is_logged_in'] !== true) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

if (isset($data['image']) && isset($data['crop'])) {
    $image_name = basename($data['image']);
    $crop_data = $data['crop'];
    $uploads_dir = 'uploads/';
    $image_path = $uploads_dir . $image_name;

    if (file_exists($image_path)) {
        list($width, $height, $type) = getimagesize($image_path);
        
        $x = $crop_data['x'];
        $y = $crop_data['y'];
        $crop_width = $crop_data['width'];
        $crop_height = $crop_data['height'];

        switch ($type) {
            case IMAGETYPE_JPEG:
                $source_image = imagecreatefromjpeg($image_path);
                break;
            case IMAGETYPE_PNG:
                $source_image = imagecreatefrompng($image_path);
                break;
            case IMAGETYPE_GIF:
                $source_image = imagecreatefromgif($image_path);
                break;
            default:
                http_response_code(400);
                echo json_encode(['success' => false, 'message' => 'Unsupported image type.']);
                exit;
        }

        $cropped_image = imagecrop($source_image, ['x' => $x, 'y' => $y, 'width' => $crop_width, 'height' => $crop_height]);

        if ($cropped_image !== false) {
            // Overwrite the original image with the cropped version
            switch ($type) {
                case IMAGETYPE_JPEG:
                    imagejpeg($cropped_image, $image_path);
                    break;
                case IMAGETYPE_PNG:
                    imagepng($cropped_image, $image_path);
                    break;
                case IMAGETYPE_GIF:
                    imagegif($cropped_image, $image_path);
                    break;
            }
            imagedestroy($source_image);
            imagedestroy($cropped_image);
            echo json_encode(['success' => true, 'message' => 'Image cropped successfully.']);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Failed to crop image.']);
        }
    } else {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Image not found.']);
    }
} else {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid request.']);
}
?>