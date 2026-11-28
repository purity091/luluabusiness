Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile((Resolve-Path "public/hero-reference-crop.png"))

# Let's crop just the right text area: x=900 to 1920, y=140 to 1320
$textRect = [System.Drawing.Rectangle]::new(900, 140, 1020, 1180)
$textBmp = $img.Clone($textRect, $img.PixelFormat)
$textBmp.Save("public/hero-right-text-ref.png", [System.Drawing.Imaging.ImageFormat]::Png)
$textBmp.Dispose()
Write-Output "Saved public/hero-right-text-ref.png"
$img.Dispose()
