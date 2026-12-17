<?php
/* POST {site}: „გამოქვეყნება“ — from now on every visitor sees this version of the site.
   The page checks every value again when it reads it (cleanData in js/app.js), so nothing unsafe can reach a page. */
require __DIR__ . '/_lib.php';
guard();
$b = body();
$site = $b['site'] ?? null;
if (!is_array($site)) fail('მონაცემები არ მოვიდა');
$rev = publish($site);
out(['rev' => $rev]);
