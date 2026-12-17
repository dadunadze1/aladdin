<?php
/* POST {cur, next}: change the admin password */
require __DIR__ . '/_lib.php';
guard();
$b = body();
$cur = $b['cur'] ?? ''; $next = $b['next'] ?? '';
if (!is_string($cur) || !is_string($next) || strlen($next) > 400) fail('არასწორი მონაცემები');
rl('check');
$c = conf();
if (empty($c['hash']) || !password_verify($cur, (string)$c['hash'])) { rl('fail'); usleep(400000); fail('მიმდინარე პაროლი არასწორია', 403); }
if (ulen($next) < 8) fail('ახალი პაროლი მინიმუმ 8 სიმბოლო უნდა იყოს');
$c['hash'] = password_hash($next, PASSWORD_DEFAULT);
$c['changed'] = gmdate('c');
conf_save($c);
rl('clear');
session_regenerate_id(true);
out(['csrf' => new_csrf()]);
