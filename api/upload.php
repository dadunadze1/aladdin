<?php
/* POST multipart "file": a picture for the site → uploads/<random>.webp (or the checked original) */
require __DIR__ . '/_lib.php';
guard();
$f = $_FILES['file'] ?? null;
if (!is_array($f) || !isset($f['error']) || is_array($f['error']) || $f['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($f['tmp_name'])) {
  $e = is_array($f) && isset($f['error']) && !is_array($f['error']) ? (int)$f['error'] : -1;
  fail($e === UPLOAD_ERR_INI_SIZE || $e === UPLOAD_ERR_FORM_SIZE ? 'სურათი ზედმეტად დიდია' : 'სურათი ვერ აიტვირთა');
}
if ($f['size'] > 8 * 1024 * 1024) fail('სურათი ზედმეტად დიდია (მაქსიმუმ 8 MB)', 413);
$info = @getimagesize($f['tmp_name']);
$types = [IMAGETYPE_JPEG => 'jpg', IMAGETYPE_PNG => 'png', IMAGETYPE_GIF => 'gif'];
if (defined('IMAGETYPE_WEBP')) $types[IMAGETYPE_WEBP] = 'webp';
if (!$info || !isset($types[$info[2]])) fail('ეს ფაილი სურათი არ არის (JPG, PNG, WEBP ან GIF)');
if ($info[0] < 1 || $info[1] < 1 || $info[0] > 8000 || $info[1] > 8000 || $info[0] * $info[1] > 40000000) fail('სურათის ზომა ზედმეტად დიდია');
if (function_exists('finfo_open')) {
  $fi = finfo_open(FILEINFO_MIME_TYPE); $mime = finfo_file($fi, $f['tmp_name']); finfo_close($fi);
  if (!in_array($mime, ['image/jpeg', 'image/png', 'image/gif', 'image/webp'], true)) fail('ეს ფაილი სურათი არ არის');
}
if (!is_dir(AL_UP) && !@mkdir(AL_UP, 0755, true)) fail('სერვერზე uploads საქაღალდე ვერ შეიქმნა', 500);
$name = bin2hex(random_bytes(12));
/* drawn again from the pixels when possible: anything hidden inside the file is dropped */
$ok = false; $ext = $types[$info[2]];
if (function_exists('imagecreatefromstring') && function_exists('imagewebp')) {
  $im = @imagecreatefromstring((string)file_get_contents($f['tmp_name']));
  if ($im) {
    if (function_exists('imagepalettetotruecolor')) @imagepalettetotruecolor($im);
    imagealphablending($im, false); imagesavealpha($im, true);
    $ext = 'webp'; $ok = @imagewebp($im, AL_UP . '/' . $name . '.webp', 86);
    imagedestroy($im);
  }
}
if (!$ok) { $ext = $types[$info[2]]; $ok = @move_uploaded_file($f['tmp_name'], AL_UP . '/' . $name . '.' . $ext); }
if (!$ok) fail('სურათი ვერ შეინახა სერვერზე', 500);
@chmod(AL_UP . '/' . $name . '.' . $ext, 0644);
out(['url' => 'uploads/' . $name . '.' . $ext]);
