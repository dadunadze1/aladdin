<?php
/* POST {action:list} → the last published versions; {action:restore, id} → publish that version again */
require __DIR__ . '/_lib.php';
guard();
$b = body();
$a = $b['action'] ?? 'list';
if ($a === 'list') {
  $items = [];
  foreach (glob(AL_HIST . '/*.json') ?: [] as $f) {
    $id = basename($f, '.json');
    $t = DateTime::createFromFormat('YmdHis', substr($id, 0, 14), new DateTimeZone('UTC'));
    $items[] = ['id' => $id, 'time' => $t ? $t->getTimestamp() : filemtime($f), 'size' => filesize($f)];
  }
  usort($items, function ($x, $y) { return strcmp($y['id'], $x['id']); });
  out(['items' => $items]);
}
if ($a === 'restore') {
  $id = $b['id'] ?? '';
  if (!is_string($id) || !preg_match('/^\d{14}-[0-9a-f]{6}$/', $id)) fail('არასწორი ვერსია');
  $f = AL_HIST . '/' . $id . '.json';
  if (!is_file($f)) fail('ეს ვერსია ვეღარ მოიძებნა', 404);
  $d = json_decode((string)file_get_contents($f), true, 64);
  if (!is_array($d)) fail('ვერსიის ფაილი დაზიანებულია', 500);
  out(['rev' => publish($d)]);
}
fail('არასწორი მოთხოვნა');
