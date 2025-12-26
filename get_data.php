<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$dataFile = 'data.json';

if (file_exists($dataFile)) {
    $jsonContent = file_get_contents($dataFile);
    $data = json_decode($jsonContent, true);
    
    if (is_array($data)) {
        echo json_encode($data);
    } else {
        echo json_encode(array());
    }
} else {
    // Create empty data file if it doesn't exist
    file_put_contents($dataFile, json_encode(array()));
    echo json_encode(array());
}
?>
