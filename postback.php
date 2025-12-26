<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Get parameters from ClickDealer postback
$type = isset($_GET['type']) ? $_GET['type'] : 'click';
$country = isset($_GET['country']) ? strtoupper($_GET['country']) : 'XX';
$click_id = isset($_GET['click_id']) ? $_GET['click_id'] : '';
$campaign_id = isset($_GET['campaign_id']) ? $_GET['campaign_id'] : '';
$revenue = isset($_GET['revenue']) ? $_GET['revenue'] : '0';
$ip = isset($_GET['ip']) ? $_GET['ip'] : $_SERVER['REMOTE_ADDR'];

// Create data entry
$data = array(
    'timestamp' => date('Y-m-d H:i:s'),
    'type' => $type,
    'country' => $country,
    'click_id' => $click_id,
    'campaign_id' => $campaign_id,
    'revenue' => $revenue,
    'ip' => $ip
);

// Read existing data
$dataFile = 'data.json';
$existingData = array();

if (file_exists($dataFile)) {
    $jsonContent = file_get_contents($dataFile);
    $existingData = json_decode($jsonContent, true);
    if (!is_array($existingData)) {
        $existingData = array();
    }
}

// Add new data
array_unshift($existingData, $data);

// Keep only last 10000 records to prevent file from getting too large
if (count($existingData) > 10000) {
    $existingData = array_slice($existingData, 0, 10000);
}

// Save data
file_put_contents($dataFile, json_encode($existingData, JSON_PRETTY_PRINT));

// Return success response
echo json_encode(array(
    'status' => 'success',
    'message' => 'Postback received',
    'data' => $data
));
?>
