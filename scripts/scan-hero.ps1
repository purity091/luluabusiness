Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile((Resolve-Path "public/hero-reference-crop.png"))
Write-Output "Hero crop width: $($img.Width) height: $($img.Height)"

# Inspect the truck: where does the truck end horizontally?
# Let's check across y=800 (mid road/truck level) from x=0 to 1920 in steps of 50
Write-Output "Scanning y=800 across x:"
for ($x = 0; $x -lt 1920; $x += 100) {
    $c = $img.GetPixel($x, 800)
    Write-Output "x=$($x): R=$($c.R) G=$($c.G) B=$($c.B)"
}

# Scan y=500 (headline text level) from x=900 to 1800
Write-Output "Scanning text area at y=500:"
for ($x = 900; $x -lt 1850; $x += 50) {
    $c = $img.GetPixel($x, 500)
    # Check if pixel is white or gold
    $isWhite = ($c.R -gt 220 -and $c.G -gt 220 -and $c.B -gt 220)
    $isGold = ($c.R -gt 180 -and $c.G -gt 130 -and $c.B -lt 100)
    if ($isWhite) { Write-Output "x=$($x) WHITE text: R=$($c.R) G=$($c.G) B=$($c.B)" }
    if ($isGold) { Write-Output "x=$($x) GOLD text: R=$($c.R) G=$($c.G) B=$($c.B)" }
}

$img.Dispose()
