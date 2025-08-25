<?php
header('Content-Type: application/json');

$dir = 'thumbs/';
$files = array_diff(scandir($dir), array('..', '.'));

$images = [];

foreach ($files as $file) {
    $baseName = pathinfo($file, PATHINFO_FILENAME);
    $images[] = [
        'thumb' => 'thumbs/' . $file,
        'full' => 'full/' . $baseName . '.jpg'
    ];
}

echo json_encode($images);
