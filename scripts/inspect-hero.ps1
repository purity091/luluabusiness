Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile((Resolve-Path "public/reference-page.png"))
Write-Output "Image width: $($img.Width) height: $($img.Height)"

# Check pixel color across header at y=50, x=100, 960, 1800
$c1 = $img.GetPixel(100, 50)
$c2 = $img.GetPixel(960, 50)
$c3 = $img.GetPixel(1800, 50)
Write-Output "Header at y=50: (100)=$($c1.R),$($c1.G),$($c1.B) (960)=$($c2.R),$($c2.G),$($c2.B) (1800)=$($c3.R),$($c3.G),$($c3.B)"

# Check when header background turns into hero background
for ($y = 0; $y -lt 300; $y += 20) {
    $c = $img.GetPixel(960, $y)
    Write-Output "y=$($y): R=$($c.R) G=$($c.G) B=$($c.B)"
}

# Crop the entire hero section: y from 0 to 1320
$heroRect = [System.Drawing.Rectangle]::new(0, 0, 1920, 1320)
$heroBmp = $img.Clone($heroRect, $img.PixelFormat)
$heroBmp.Save("public/hero-reference-crop.png", [System.Drawing.Imaging.ImageFormat]::Png)
$heroBmp.Dispose()
Write-Output "Saved public/hero-reference-crop.png"

# Also crop the truck part: where the truck is on the left
# In y=200..1300, x=0..1000
$truckRect = [System.Drawing.Rectangle]::new(0, 100, 950, 1220)
$truckBmp = $img.Clone($truckRect, $img.PixelFormat)
$truckBmp.Save("public/truck-clean.jpg", [System.Drawing.Imaging.ImageFormat]::Jpeg)
$truckBmp.Dispose()
Write-Output "Saved public/truck-clean.jpg"

$img.Dispose()

