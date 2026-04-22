<?php
$data = json_encode([
    "from" => "Saddar",
    "to" => "Gulshan"
]);

$options = [
    "http" => [
        "header"  => "Content-type: application/json",
        "method"  => "POST",
        "content" => $data
    ]
];

$context = stream_context_create($options);
$result = file_get_contents("http://localhost:5000/route", false, $context);

echo $result;
?>