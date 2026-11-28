Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile((Resolve-Path "public/hero-truck-clean.png"))
Write-Output "hero-truck-clean: $($img.Width) x $($img.Height)"
for ($y = 100; $y -lt $img.Height; $y += 100) {
    $c = $img.GetPixel($img.Width - 10, $y)
    Write-Output "y=$($y): R=$($c.R) G=$($c.G) B=$($c.B)"
}
$img.Dispose()
