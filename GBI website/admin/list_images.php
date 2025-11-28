<?php
header('Content-Type: application/json');

$dir = 'uploads/';
$files = scandir($dir);
$images = [];

foreach($files as $file) {
    if($file !== '.' && $file !== '..') {
        $images[] = $file;
    }
}

$page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
$limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 40;
$offset = ($page - 1) * $limit;
$total_images = count($images);
$total_pages = ceil($total_images / $limit);

$paginated_images = array_slice($images, $offset, $limit);

echo json_encode([
    'images' => $paginated_images,
    'totalPages' => $total_pages
]);
?>