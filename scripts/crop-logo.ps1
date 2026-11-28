Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile((Resolve-Path "public/reference-page.png"))

# Logo is in header on the right: x=1450 to 1850, y=10 to 120
# Let's crop a generous area: x=1400 to 1860, y=10 to 120
$logoRect = [System.Drawing.Rectangle]::new(1400, 15, 460, 95)
$logoBmp = $img.Clone($logoRect, $img.PixelFormat)
$logoBmp.Save("public/brand-logo-full.png", [System.Drawing.Imaging.ImageFormat]::Png)
$logoBmp.Dispose()
Write-Output "Saved public/brand-logo-full.png"
$img.Dispose()
