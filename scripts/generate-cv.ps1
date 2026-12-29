# Edit cv.html, then run this script to refresh the portfolio's downloadable PDF.


$OutputPath = Join-Path $PSScriptRoot '..\public\assets\Biplab-Mandal-CV.pdf'

$ErrorActionPreference = 'Stop'
$browser = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
  "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
if (!$browser) { throw 'Install Microsoft Edge or Google Chrome to generate the CV.' }

$source = [uri]::new((Resolve-Path -LiteralPath (Join-Path $PSScriptRoot 'cv.html')).Path)
$profile = Join-Path $env:TEMP 'portfolio-cv-headless'
$draft = Join-Path $env:TEMP ("portfolio-cv-{0}.pdf" -f [guid]::NewGuid())
$arguments = @(
  '--headless'
  '--disable-extensions'
  '--no-first-run'
  '--no-pdf-header-footer'
  ('--user-data-dir="{0}"' -f $profile)
  ('--print-to-pdf="{0}"' -f $draft)
  $source.AbsoluteUri
)
$result = Start-Process -FilePath $browser -ArgumentList $arguments -WindowStyle Hidden -Wait -PassThru
if ($result.ExitCode -ne 0 -or !(Test-Path -LiteralPath $draft)) {
  throw 'PDF export failed. The existing CV was preserved.'
}

$pdf = [Text.Encoding]::ASCII.GetString([IO.File]::ReadAllBytes($draft))
if ([regex]::Matches($pdf, '/Type\s*/Page\b').Count -ne 1) {
  throw "Expected a single page. Check the layout in $draft before replacing the CV."
}
Move-Item -LiteralPath $draft -Destination $OutputPath -Force
Write-Output "Generated $OutputPath"
