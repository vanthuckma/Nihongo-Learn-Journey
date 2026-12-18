# Nihongo Pro Journey - tang phien ban, kiem tra du lieu, commit va push len GitHub.
# Duoc goi tu update.bat. Chi dung ky tu ASCII trong tep nay de PowerShell 5 doc dung.
param([ValidateSet('build', 'patch', 'minor', 'major')][string]$Bump = 'build')
$ErrorActionPreference = 'Stop'
try { [Console]::InputEncoding = [System.Text.Encoding]::UTF8; [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch { }
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root
$Repo = 'https://github.com/vanthuckma/Nihongo-Learn-Journey.git'
$Pages = 'https://vanthuckma.github.io/Nihongo-Learn-Journey/www/'
$Utf8 = New-Object System.Text.UTF8Encoding($false)
function ReadText($p) { [System.IO.File]::ReadAllText((Join-Path $Root $p), $Utf8) }
function WriteText($p, $t) { [System.IO.File]::WriteAllText((Join-Path $Root $p), $t, $Utf8) }

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Host 'Chua cai Git. Tai tai https://git-scm.com/download/win roi chay lai.' -ForegroundColor Red; exit 1
}

# Require a real clone and Node before changing release files.
if (-not (Get-Command node -ErrorAction SilentlyContinue) -or -not (Get-Command npm -ErrorAction SilentlyContinue)) { Write-Host 'Install Node.js LTS first.'; exit 1 }
if (-not (Test-Path (Join-Path $Root '.git'))) {
  Write-Host ('Thu muc nay khong phai ban git: ' + $Root) -ForegroundColor Red
  $parent = Split-Path -Parent $Root
  if (Test-Path (Join-Path $parent '.git')) { Write-Host ('Hay chay update.bat trong thu muc: ' + $parent) -ForegroundColor Yellow }
  else { Write-Host 'Hay chay update.bat trong thu muc app da ket noi GitHub (co thu muc .git), khong chay trong ban giai nen ZIP.' -ForegroundColor Yellow }
  exit 1
}
$branch = git branch --show-current
if ($branch -ne 'main') { Write-Host 'Switch to main before release.'; exit 1 }
git fetch origin main
if ($LASTEXITCODE -ne 0) { exit 1 }
git merge-base --is-ancestor origin/main HEAD
if ($LASTEXITCODE -ne 0) { Write-Host 'Remote main has changes. Merge them before release.'; exit 1 }

# 1) Phien ban hien thi (version) giu nguyen khi chay binh thuong; chi tang so ban dung (build).
#    build: moi lan cap nhat +1 -> nguoi dung duoc bao "Co ban cap nhat moi".
#    patch/minor/major: khi phat hanh chinh thuc thi tang ca so phien ban hien thi.
$vj = ReadText 'www/version.json' | ConvertFrom-Json
$build = 0; if ($vj.PSObject.Properties.Name -contains 'build') { $build = [int]$vj.build }
$p = $vj.version.Split('.') | ForEach-Object { [int]$_ }
switch ($Bump) { 'major' { $p = @(($p[0] + 1), 0, 0) } 'minor' { $p = @($p[0], ($p[1] + 1), 0) } 'patch' { $p = @($p[0], $p[1], ($p[2] + 1)) } default { } }
$new = ($p -join '.')
$newBuild = $build + 1
Write-Host ''
Write-Host ("Phien ban: {0}  (ban dung {1} -> {2})" -f $new, $build, $newBuild) -ForegroundColor Cyan
# Neu co tools/next-notes.txt (moi dong mot y), dung lam noi dung mac dinh roi xoa trang tep.
$nn = Join-Path $Root 'tools/next-notes.txt'; $pre = ''; $preList = @()
if (Test-Path $nn) { $preList = @((ReadText 'tools/next-notes.txt') -split "`r?`n" | ForEach-Object { $_.Trim() } | Where-Object { $_ }); $pre = $preList -join ' | ' }
if ($pre) { Write-Host ('Noi dung soan san: ' + $pre) -ForegroundColor DarkGray }
$notes = Read-Host 'Noi dung cap nhat (cach nhau bang dau ;  - Enter de dung noi dung soan san)'
if ([string]::IsNullOrWhiteSpace($notes)) { $notes = $pre }
if ([string]::IsNullOrWhiteSpace($notes)) { $notes = 'Cai thien va sua loi' }
if ($pre -and $notes -eq $pre) { $list = $preList } else { $list = @($notes.Split(';') | ForEach-Object { $_.Trim() } | Where-Object { $_ }) }
# Xac nhan truoc khi doi tep va dua len GitHub (chua co tep nao bi thay doi o buoc nay).
Write-Host ''
Write-Host ("Se phat hanh ban dung {0} voi noi dung:" -f $newBuild) -ForegroundColor Cyan
$list | ForEach-Object { Write-Host ('  - ' + $_) }
$ok = Read-Host 'Dong y kiem tra va dua len GitHub? (y/N)'
if ($ok -ne 'y' -and $ok -ne 'Y') { Write-Host 'Da huy. Khong co tep nao bi thay doi.' -ForegroundColor Yellow; exit 1 }
if ($pre -and (Test-Path $nn)) { WriteText 'tools/next-notes.txt' '' }
$date = Get-Date -Format 'yyyy-MM-dd'

# 2) Ghi so phien ban + ban dung vao cac tep
$obj = [ordered]@{ version = $new; build = $newBuild; date = $date; notes = $list }
WriteText 'www/version.json' (($obj | ConvertTo-Json -Depth 3) + "`n")
$mj = ReadText 'www/js/main.js'
$mj = $mj -replace "const VERSION = '[0-9.]+';", "const VERSION = '$new';"
$mj = $mj -replace "const BUILD = [0-9]+;", "const BUILD = $newBuild;"
WriteText 'www/js/main.js' $mj
WriteText 'www/sw.js' ((ReadText 'www/sw.js') -replace "const VERSION = 'journey-[^']+';", "const VERSION = 'journey-b$newBuild';")
WriteText 'package.json' ((ReadText 'package.json') -replace '"version": "[0-9.]+"', ('"version": "' + $new + '"'))
$log = if (Test-Path (Join-Path $Root 'CHANGELOG.md')) { ReadText 'CHANGELOG.md' } else { "# Lich su cap nhat`n" }
$entry = "## $new - ban dung $newBuild ($date)`n" + (($list | ForEach-Object { "- $_" }) -join "`n") + "`n`n"
$i = $log.IndexOf('## ')
if ($i -ge 0) { $log = $log.Insert($i, $entry) } else { $log = $log + "`n" + $entry }
WriteText 'CHANGELOG.md' $log

# README: cap nhat so ban dung (so lieu chi tiet do tests/content.cjs tinh khi co Node.js)
$rd = ReadText 'README.md'
$rd2 = [regex]::Replace($rd, '\*\*B\S+ d\S+ \d+\*\* \([0-9.]+\)', { param($m) ($m.Value -replace '\d+\*\*', "$newBuild**") -replace '\([0-9.]+\)', "($new)" })
if ($rd2 -ne $rd) { WriteText 'README.md' $rd2 }

# 3) Kiem tra du lieu (neu may co Node.js)
if (Get-Command node -ErrorAction SilentlyContinue) {
  Write-Host 'Kiem tra du lieu...' -ForegroundColor Cyan
  # Luu ket qua kiem tra cung ban dung (tests/last-run.txt); commit SHA = tag b<build> tren GitHub.
  $os = [System.Environment]::OSVersion.VersionString
  $eap = $ErrorActionPreference; $ErrorActionPreference = 'Continue'
  $out = & npm run check 2>&1; $code = $LASTEXITCODE
  $ErrorActionPreference = $eap
  $out | ForEach-Object { Write-Host $_ }
  $hdr = "build $newBuild | $date $(Get-Date -Format 'HH:mm') | node $(node --version) | $os | ket qua: " + $(if ($code -eq 0) { 'DAT' } else { 'LOI' })
  WriteText 'tests/last-run.txt' ((@($hdr, '') + @($out | ForEach-Object { "$_" })) -join "`n")
  $global:LASTEXITCODE = $code
  if ($LASTEXITCODE -ne 0) { Write-Host 'Du lieu co loi - da dung lai, chua dua len GitHub.' -ForegroundColor Red; exit 1 }
}

# 4) Git: publish only after successful checks.
git add -A
if ($LASTEXITCODE -ne 0) { exit 1 }
# Thu muc co .git rieng (vd. ban clone/giai nen nam ben trong) bi git ghi thanh 'submodule' khong co .gitmodules
# -> GitHub Pages bao loi va khong dang ban moi. Bo chung khoi ban phat hanh (tep tren may van giu nguyen).
$links = @(git ls-files -s | Where-Object { $_ -match '^160000 ' } | ForEach-Object { ($_ -split "`t", 2)[1] })
foreach ($l in $links) {
  git rm --cached -q -- $l
  $gi = Join-Path $Root '.gitignore'
  if (-not ((Get-Content $gi -ErrorAction SilentlyContinue) -contains ($l + '/'))) { [IO.File]::AppendAllText($gi, "`n" + $l + "/`n", (New-Object Text.UTF8Encoding $false)) }
  git add .gitignore
  Write-Host ("Bo thu muc git long nhau khoi ban phat hanh: {0} (GitHub Pages khong dang duoc neu co no)" -f $l) -ForegroundColor Yellow
}
git commit -q -m ("v{0} build {1}: {2}" -f $new, $newBuild, ($list -join '; '))
if ($LASTEXITCODE -ne 0) { exit 1 }
git tag -a ("b{0}" -f $newBuild) -m ("v{0} build {1}" -f $new, $newBuild) 2>$null
if ($LASTEXITCODE -ne 0) { exit 1 }
git push -u origin main --follow-tags
if ($LASTEXITCODE -ne 0) {
  Write-Host 'Push that bai. Neu GitHub hoi dang nhap, hay dang nhap tai khoan vanthuckma roi chay lai.' -ForegroundColor Red
  Write-Host 'Neu bao "rejected": chay  git pull --rebase origin main  roi chay lai update.bat.' -ForegroundColor Yellow
  exit 1
}
Write-Host ''
Write-Host ("Da dua v{0} (ban dung {1}) len GitHub. Trang app: {2}" -f $new, $newBuild, $Pages) -ForegroundColor Green
exit 0
