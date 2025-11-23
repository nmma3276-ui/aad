# Download sample images from ampcoreuae.com into public/images/ampcore
# Run this script from the repository root (PowerShell 5.1+)

$repoRoot = (Get-Location).Path
$destDir = Join-Path $repoRoot 'public\images\ampcore'

if (-not (Test-Path $destDir)) {
  New-Item -ItemType Directory -Path $destDir -Force | Out-Null
}

$urls = @(
  'https://ampcoreuae.com//images/banner/Ampcore_Electrical_Banner_bg-1-1.jpg',
  'https://www.ampcoreuae.com/images/features/01.png',
  'https://www.ampcoreuae.com/images/features/02.png',
  'https://www.ampcoreuae.com/images/features/03.png',
  'https://www.ampcoreuae.com/images/features/04.png',
  'https://www.ampcoreuae.com/images/services/lighting.jpg',
  'https://www.ampcoreuae.com/images/services/rewires.jpg',
  'https://www.ampcoreuae.com/images/services/switchgear.jpg',
  'https://www.ampcoreuae.com/images/services/power.jpg',
  'https://www.ampcoreuae.com/images/projects/ElectricalWrokAutodrome-2.jpg',
  'https://www.ampcoreuae.com/images/projects/ElectricalWrokAutodrome-3.jpg',
  'https://www.ampcoreuae.com/images/testimonial/01.jpg',
  'https://www.ampcoreuae.com/images/clients/dewa.jpg',
  'https://www.ampcoreuae.com/images/clients/CollinsAerospace_Logo_White.jpg'
)

foreach ($url in $urls) {
  try {
    $fileName = [IO.Path]::GetFileName($url)
    if ([string]::IsNullOrWhiteSpace($fileName)) {
      Write-Host "Skipping URL (no filename found): $url" -ForegroundColor Yellow
      continue
    }
    $outPath = Join-Path $destDir $fileName
    if (-not (Test-Path $outPath)) {
      Write-Host "Downloading $fileName..."
      Invoke-WebRequest -Uri $url -OutFile $outPath -UseBasicParsing -TimeoutSec 30
      Write-Host "Saved to $outPath" -ForegroundColor Green
    } else {
      Write-Host "Already exists, skipping: $fileName" -ForegroundColor Cyan
    }
  } catch {
    Write-Host "Failed to download $url -- $_" -ForegroundColor Red
  }
}

Write-Host "Done. Check the folder: $destDir" -ForegroundColor Green
