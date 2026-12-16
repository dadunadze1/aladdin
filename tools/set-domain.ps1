# ============================================================
#  Aladdin Toy Shop — set the site's real address (domain)
#  Run: right-click this file -> "Run with PowerShell"
#   or: powershell -ExecutionPolicy Bypass -File tools\set-domain.ps1 -Domain mydomain.ge
#  It rewrites the address in index.html, privacy.html, 404.html,
#  robots.txt and sitemap.xml (Google, Facebook and the canonical link use it).
# ============================================================
param([string]$Domain)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
if (-not $Domain) { $Domain = Read-Host 'ჩაწერე დომენი (მაგ. aladdintoys.ge)' }
$d = $Domain.Trim().ToLower() -replace '^https?://', '' -replace '^www\.', '' -replace '/.*$', ''
if ($d -notmatch '^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$') { Write-Host "არასწორი დომენი: $Domain" -ForegroundColor Red; exit 1 }
$new = "https://$d/"
$utf8 = New-Object System.Text.UTF8Encoding($false)
$robots = [IO.File]::ReadAllText((Join-Path $root 'robots.txt'), $utf8)
$m = [regex]::Match($robots, 'Sitemap:\s*(\S+?)sitemap\.xml')
if (-not $m.Success) { Write-Host 'robots.txt-ში ძველი მისამართი ვერ მოიძებნა' -ForegroundColor Red; exit 1 }
$old = $m.Groups[1].Value
if ($old -eq $new) { Write-Host "მისამართი უკვე $new არის"; exit 0 }
foreach ($f in 'index.html', 'privacy.html', '404.html', 'robots.txt', 'sitemap.xml') {
  $p = Join-Path $root $f
  $t = [IO.File]::ReadAllText($p, $utf8)
  [IO.File]::WriteAllText($p, $t.Replace($old, $new), $utf8)
}
Write-Host "მზადაა: $old -> $new" -ForegroundColor Green
