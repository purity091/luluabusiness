Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile((Resolve-Path "public/reference-page.png"))
# Golden bar is at y=1320 to 1440
$railRect = [System.Drawing.Rectangle]::new(0, 1310, 1920, 120)
$railBmp = $img.Clone($railRect, $img.PixelFormat)
$railBmp.Save("public/reference-rail-crop.png", [System.Drawing.Imaging.ImageFormat]::Png)
$railBmp.Dispose()
Write-Output "Saved public/reference-rail-crop.png"
$img.Dispose()
