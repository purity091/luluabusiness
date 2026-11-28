Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile((Resolve-Path "public/brand-logo-full.png"))
# Make transparent where pixel is white or near white: R>240, G>240, B>240
for ($y = 0; $y -lt $img.Height; $y++) {
    for ($x = 0; $x -lt $img.Width; $x++) {
        $c = $img.GetPixel($x, $y)
        if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
            $img.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 255, 255, 255))
        }
    }
}
$img.Save("public/brand-logo-transparent.png", [System.Drawing.Imaging.ImageFormat]::Png)
$img.Dispose()
Write-Output "Saved public/brand-logo-transparent.png with transparency"
