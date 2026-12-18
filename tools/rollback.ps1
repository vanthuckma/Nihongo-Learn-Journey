# Nihongo Pro Journey - quay ve noi dung app cua mot ban dung cu (tag b<N>) va phat hanh lai thanh ban dung moi.
# Duoc goi tu rollback.bat. Du lieu hoc cua nguoi dung (tren thiet bi) KHONG bi xoa; schema du lieu khong bi ha.
# Chi dung ky tu ASCII trong tep nay de PowerShell 5 doc dung.
param([string]$Build = '')
$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { Write-Host 'Chua cai Git.' -ForegroundColor Red; exit 1 }
if (git status --porcelain) { Write-Host 'Thu muc con thay doi chua dua len. Hay chay update.bat truoc (hoac huy thay doi) roi thu lai.' -ForegroundColor Red; exit 1 }
$ErrorActionPreference = 'Continue'
git fetch -q --tags origin 2>$null
$tags = @(git tag --list 'b*' --sort=-creatordate)
if (-not $tags.Count) { Write-Host 'Chua co tag ban dung nao (tag duoc tao tu ban dung 1 tro di).' -ForegroundColor Red; exit 1 }
Write-Host 'Cac ban dung da phat hanh (moi nhat truoc):' -ForegroundColor Cyan
$tags | Select-Object -First 10 | ForEach-Object { Write-Host ('  ' + $_ + '  ' + (git log -1 --format='%ad  %s' --date=short $_)) }
if (-not $Build) { $Build = Read-Host 'Quay ve ban dung so may? (vd: 1)' }
$tag = 'b' + ($Build -replace '^b', '')
if ($tags -notcontains $tag) { Write-Host ('Khong co tag ' + $tag) -ForegroundColor Red; exit 1 }
$ok = Read-Host ('Khoi phuc noi dung app (thu muc www) ve ' + $tag + ' roi phat hanh thanh ban dung moi? (y/N)')
if ($ok -ne 'y' -and $ok -ne 'Y') { Write-Host 'Da huy.'; exit 1 }

# Tep moi them sau ban do -> xoa; con lai lay tu tag. Giu version.json hien tai (so ban dung chi tang, khong giam).
git diff --name-only --diff-filter=A $tag HEAD -- www | ForEach-Object { git rm -q -- $_ }
git checkout $tag -- www
git checkout HEAD -- www/version.json
[System.IO.File]::WriteAllText((Join-Path $Root 'tools/next-notes.txt'), ('Quay ve noi dung ban dung ' + ($tag -replace '^b', '') + "`n"), (New-Object System.Text.UTF8Encoding($false)))
$env:NIHONGO_ROLLBACK = '1'   # tests/content.cjs: ID bien mat chi canh bao (tien do van nam tren may nguoi dung)
& powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot 'release.ps1') -Bump build
exit $LASTEXITCODE
