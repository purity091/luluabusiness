Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile((Resolve-Path "public/brand-logo-full.png"))

# Dark blue pixels in logo: R < 50, G < 80, B < 120 -> convert to White R=255, G=255, B=255
# White background pixels: R > 230, G > 230, B > 230 -> convert to Transparent Alpha=0
# Gold pixels in pearl: R > 170, G > 120, B < 80 -> keep gold R=202, G=162, B=60
for ($y = 0; $y -lt $img.Height; $y++) {
    for ($x = 0; $x -lt $img.Width; $x++) {
        $c = $img.GetPixel($x, $y)
        if ($c.R -gt 230 -and $c.G -gt 230 -and $c.B -gt 230) {
            $img.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 255, 255, 255))
        } elseif ($c.R -lt 100 -and $c.G -lt 120 -and $c.B -lt 160) {
            # Navy blue text/lines -> make white
            $img.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, 255, 255, 255))
        }
    }
}

$img.Save("public/brand-logo-white.png", [System.Drawing.Imaging.ImageFormat]::Png)
$img.Dispose()
Write-Output "Saved public/brand-logo-white.png"
