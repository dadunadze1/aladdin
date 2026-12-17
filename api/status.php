<?php
/* GET: is there a server, is the admin password created yet, is this browser logged in + the security token */
require __DIR__ . '/_lib.php';
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') fail('არასწორი მოთხოვნა', 405);
same_origin();
sess();
$c = conf();
$configured = !empty($c['hash']);
if (!$configured) setup_code();
out(['app' => 'aladdin', 'configured' => $configured, 'auth' => !empty($_SESSION['adm']), 'csrf' => $_SESSION['csrf']]);
