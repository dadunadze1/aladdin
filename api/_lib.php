<?php
/* Aladdin Toy Shop — the server side of the admin: login, „გამოქვეყნება“ (publishing), pictures, versions.
   Works on ordinary PHP hosting (cPanel, PHP 7.3 or newer). Everything it writes goes to ../data and ../uploads.
   This file is only included by the other api/*.php files; opened directly it does nothing. */
declare(strict_types=1);
if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === __FILE__) { http_response_code(404); exit; }

define('AL_ROOT', dirname(__DIR__));
define('AL_DATA', AL_ROOT . '/data');
define('AL_UP', AL_ROOT . '/uploads');
define('AL_CONF', AL_DATA . '/_config.php');
define('AL_CODE', AL_DATA . '/_setup_code.txt');
define('AL_HIST', AL_DATA . '/history');
define('AL_MAX_BODY', 12 * 1024 * 1024);   // the whole site; pictures are separate files on the server
define('AL_KEEP', 30);                       // published versions kept for „აღდგენა“
define('AL_IDLE', 8 * 3600);                 // admin session ends after 8 hours without activity

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header('X-Frame-Options: DENY');

function out(array $a = [], int $code = 200): void {
  http_response_code($code);
  if (!array_key_exists('ok', $a)) $a['ok'] = $code < 400;
  echo json_encode($a, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  exit;
}
function fail(string $msg, int $code = 400): void { out(['ok' => false, 'error' => $msg], $code); }

/* length in letters (Georgian letters are several bytes) */
function ulen(string $s): int { $n = preg_match_all('/./us', $s); return $n === false ? strlen($s) : $n; }

function https(): bool {
  return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || strtolower($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
}

/* the admin session: cookie only over https, invisible to scripts, never sent from other sites */
function sess(): void {
  if (session_status() === PHP_SESSION_ACTIVE) return;
  ini_set('session.use_strict_mode', '1');
  ini_set('session.use_only_cookies', '1');
  ini_set('session.gc_maxlifetime', (string)AL_IDLE);
  session_name('al_s');
  session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'secure' => https(), 'httponly' => true, 'samesite' => 'Strict']);
  session_start();
  $now = time();
  if (!empty($_SESSION['adm']) && $now - (int)($_SESSION['seen'] ?? 0) > AL_IDLE) { $_SESSION = []; session_regenerate_id(true); }
  $_SESSION['seen'] = $now;
  if (empty($_SESSION['csrf']) || !is_string($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
}
function new_csrf(): string { $_SESSION['csrf'] = bin2hex(random_bytes(32)); return $_SESSION['csrf']; }

/* requests must come from this same site */
function same_origin(): void {
  $host = strtolower($_SERVER['HTTP_HOST'] ?? '');
  $o = $_SERVER['HTTP_ORIGIN'] ?? '';
  if ($o !== '' && $o !== 'null') {
    $h = strtolower((string)parse_url($o, PHP_URL_HOST)); $p = parse_url($o, PHP_URL_PORT);
    if ($h === '' || $h . ($p ? ':' . $p : '') !== $host) fail('სხვა საიტიდან მოთხოვნა დაბლოკილია', 403);
  } elseif ($o === 'null') fail('სხვა საიტიდან მოთხოვნა დაბლოკილია', 403);
  $sf = $_SERVER['HTTP_SEC_FETCH_SITE'] ?? '';
  if ($sf !== '' && $sf !== 'same-origin') fail('სხვა საიტიდან მოთხოვნა დაბლოკილია', 403);
}

/* every action: POST, from this site, with the page's security token, and (mostly) by the logged-in admin */
function guard(bool $needAdmin = true): void {
  if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') fail('არასწორი მოთხოვნა', 405);
  same_origin();
  sess();
  $t = $_SERVER['HTTP_X_CSRF'] ?? '';
  if (!is_string($t) || $t === '' || !hash_equals($_SESSION['csrf'], $t)) fail('უსაფრთხოების შემოწმება ვერ გაიარა — განაახლე გვერდი და სცადე თავიდან', 403);
  if ($needAdmin && empty($_SESSION['adm'])) fail('სესია ამოიწურა — შედი ადმინში თავიდან', 401);
}

function body(): array {
  $len = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
  if ($len > AL_MAX_BODY) fail('მონაცემები ზედმეტად დიდია', 413);
  $raw = file_get_contents('php://input', false, null, 0, AL_MAX_BODY + 1);
  if ($raw === false || strlen($raw) > AL_MAX_BODY) fail('მონაცემები ზედმეტად დიდია', 413);
  if ($raw === '') { if ($len > 0) fail('მონაცემები ზედმეტად დიდია სერვერისთვის — ჰოსტინგზე გაზარდე post_max_size', 413); return []; }
  $j = json_decode($raw, true, 64);
  if (!is_array($j)) fail('არასწორი მონაცემები');
  return $j;
}

function write_atomic(string $file, string $data): void {
  $dir = dirname($file);
  if (!is_dir($dir) && !@mkdir($dir, 0755, true)) fail('სერვერზე საქაღალდე ვერ შეიქმნა (' . basename($dir) . ') — შეამოწმე უფლებები', 500);
  $tmp = $dir . '/.tmp-' . bin2hex(random_bytes(6));
  if (@file_put_contents($tmp, $data, LOCK_EX) === false || !@rename($tmp, $file)) {
    @unlink($tmp);
    fail('სერვერზე ფაილი ვერ ჩაიწერა (' . basename($file) . ') — შეამოწმე საქაღალდის უფლებები', 500);
  }
  @chmod($file, 0644);
}

/* settings: only the password fingerprint (password_hash), never the password itself */
function conf(): array {
  if (!is_file(AL_CONF)) return [];
  $c = include AL_CONF;
  return is_array($c) ? $c : [];
}
function conf_save(array $c): void {
  write_atomic(AL_CONF, "<?php\n/* Aladdin admin settings, written by the server. Keep private. */\nreturn " . var_export($c, true) . ";\n");
  if (function_exists('opcache_invalidate')) @opcache_invalidate(AL_CONF, true);
}

/* first start: a one-time code in data/_setup_code.txt (readable only in the hosting file manager), so that
   nobody else can create the admin password before the owner does */
function setup_code(): string {
  if (is_file(AL_CODE)) { $c = trim((string)@file_get_contents(AL_CODE)); if (preg_match('/^[A-Z0-9]{4}-[A-Z0-9]{4}$/', $c)) return $c; }
  $abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; $c = '';
  for ($i = 0; $i < 8; $i++) { $c .= $abc[random_int(0, strlen($abc) - 1)]; if ($i === 3) $c .= '-'; }
  write_atomic(AL_CODE, $c . "\n");
  return $c;
}

/* too many wrong passwords from one address → wait 15 minutes */
function rl(string $op): void {
  $f = AL_DATA . '/_rl.json'; $win = 900; $max = 8; $now = time();
  $id = substr(hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|aladdin'), 0, 32);
  if (!is_dir(AL_DATA)) @mkdir(AL_DATA, 0755, true);
  $fh = @fopen($f, 'c+'); if (!$fh) return;
  flock($fh, LOCK_EX);
  $d = json_decode((string)stream_get_contents($fh), true); if (!is_array($d)) $d = [];
  foreach ($d as $k => $v) if (!is_array($v) || (int)($v['t'] ?? 0) < $now - $win) unset($d[$k]);
  $e = $d[$id] ?? ['n' => 0, 't' => $now];
  $blocked = false;
  if ($op === 'check') $blocked = $e['n'] >= $max;
  elseif ($op === 'fail') { $e['n']++; $e['t'] = $now; $d[$id] = $e; }
  elseif ($op === 'clear') unset($d[$id]);
  if (count($d) > 5000) $d = array_slice($d, -5000, null, true);
  ftruncate($fh, 0); rewind($fh); fwrite($fh, json_encode($d)); fflush($fh); flock($fh, LOCK_UN); fclose($fh);
  if ($blocked) fail('ძალიან ბევრი არასწორი მცდელობა — სცადე ' . max(1, (int)ceil(((int)$e['t'] + $win - $now) / 60)) . ' წუთში', 429);
}

/* publishing: data/site.js is read by every visitor's page; data/site.json and data/history/ keep copies */
function publish(array $site): string {
  $keep = ['products', 'contact', 'cats', 'texts', 'theme', 'bans', 'pgb', 'layout'];
  $o = [];
  foreach ($keep as $k) if (array_key_exists($k, $site)) $o[$k] = $site[$k];
  $rev = gmdate('YmdHis') . '-' . bin2hex(random_bytes(3));
  $o['rev'] = $rev;
  $flags = JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT;
  $json = json_encode($o, $flags);
  if ($json === false) fail('მონაცემები ვერ დამუშავდა');
  write_atomic(AL_DATA . '/site.json', $json);
  write_atomic(AL_DATA . '/site.js', "/* Published from the admin panel, " . gmdate('Y-m-d H:i') . " UTC. Do not edit by hand. */\nwindow.SITE0=" . $json . ";\n");
  write_atomic(AL_HIST . '/' . $rev . '.json', $json);
  $all = glob(AL_HIST . '/*.json') ?: [];
  rsort($all);
  foreach (array_slice($all, AL_KEEP) as $old) @unlink($old);
  return $rev;
}
