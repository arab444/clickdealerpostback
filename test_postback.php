<?php
// Script untuk testing postback - generate data dummy
$countries = ['ID', 'US', 'GB', 'AU', 'MY', 'SG', 'TH', 'VN', 'PH', 'IN'];
$types = ['click', 'lead'];

// Generate 20 random postbacks
for ($i = 0; $i < 20; $i++) {
    $type = $types[array_rand($types)];
    $country = $countries[array_rand($countries)];
    $click_id = 'CLK' . rand(100000, 999999);
    $campaign_id = 'CMP' . rand(1000, 9999);
    $revenue = $type === 'lead' ? rand(10, 100) / 10 : 0;
    $ip = rand(1, 255) . '.' . rand(1, 255) . '.' . rand(1, 255) . '.' . rand(1, 255);
    
    $url = "http://localhost/postback.php?type=$type&country=$country&click_id=$click_id&campaign_id=$campaign_id&revenue=$revenue&ip=$ip";
    
    file_get_contents($url);
    echo "Generated: $type - $country - $revenue<br>";
    usleep(100000); // 0.1 second delay
}

echo "<br><strong>Testing selesai! Refresh dashboard untuk melihat data.</strong>";
?>
