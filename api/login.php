<?php
/* POST {password, setup, code}: log in, or (first time on this server) create the admin password */
require __DIR__ . '/_lib.php';
guard(false);
$b = body();
$pw = $b['password'] ?? '';
if (!is_string($pw) || $pw === '' || strlen($pw) > 400) fail('ჩაწერე პაროლი');
rl('check');
$c = conf();
if (empty($c['hash'])) {
  if (empty($b['setup'])) fail('ჯერ შექმენი ადმინის პაროლი — განაახლე გვერდი', 409);
  $code = strtoupper(trim((string)($b['code'] ?? '')));
  if (!hash_equals(setup_code(), $code)) { rl('fail'); usleep(400000); fail('დაყენების კოდი არასწორია. ის წერია ჰოსტინგის ფაილში data/_setup_code.txt', 403); }
  if (ulen($pw) < 8) fail('პაროლი მინიმუმ 8 სიმბოლო უნდა იყოს');
  $c['hash'] = password_hash($pw, PASSWORD_DEFAULT);
  $c['created'] = gmdate('c');
  conf_save($c);
  @unlink(AL_CODE);
} else {
  if (!password_verify($pw, (string)$c['hash'])) { rl('fail'); usleep(400000); fail('პაროლი არასწორია', 403); }
  if (password_needs_rehash((string)$c['hash'], PASSWORD_DEFAULT)) { $c['hash'] = password_hash($pw, PASSWORD_DEFAULT); conf_save($c); }
}
rl('clear');
session_regenerate_id(true);
$_SESSION['adm'] = 1;
$_SESSION['seen'] = time();
out(['csrf' => new_csrf()]);
