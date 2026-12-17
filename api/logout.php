<?php
/* POST: end the admin session */
require __DIR__ . '/_lib.php';
guard(false);
$_SESSION = [];
session_regenerate_id(true);
out(['csrf' => new_csrf()]);
