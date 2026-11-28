Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile((Resolve-Path "public/hero-reference-crop.png"))

# Where does the truck end horizontally?
# The truck cabin and trailer are on the left.
# Let's inspect where the trailer front/back ends.
# In the original image, where does the text begin?
# Text is on the right: x > 1100.
# The truck trailer is around x = 50 to 800.
# Let's crop from x=0 to x=850, y=140 to 1320 (height = 1180).
$truckRect = [System.Drawing.Rectangle]::new(0, 140, 850, 1180)
$truckBmp = $img.Clone($truckRect, $img.PixelFormat)
$truckBmp.Save("public/hero-truck-clean.png", [System.Drawing.Imaging.ImageFormat]::Png)
$truckBmp.Dispose()

# Let's also check if there is any text in x=0..850
Write-Output "Cropped hero-truck-clean.png with width 850, height 1180"

# Now let's inspect the exact text lines and positions in the reference image on the right (x=1000..1850, y=200..1200)
# Let's see what lines of text exist.
$img.Dispose()
