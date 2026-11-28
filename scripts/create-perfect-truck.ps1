Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile((Resolve-Path "public/hero-reference-crop.png"))

# Let's inspect the dimensions:
Write-Output "Hero size: $($img.Width) x $($img.Height)"

# In hero-reference-crop.png:
# Truck is on left: x=0 to x=720, y=140 to 1320
# Road asphalt with yellow line curves across bottom
# Let's see if we crop the truck with the road and mountains from x=0 to x=800
# and blend it into the navy right side
$truckFullRect = [System.Drawing.Rectangle]::new(0, 130, 800, 1180)
$truckFull = $img.Clone($truckFullRect, $img.PixelFormat)
$truckFull.Save("public/hero-truck-perfect.jpg", [System.Drawing.Imaging.ImageFormat]::Jpeg)
$truckFull.Dispose()

Write-Output "Saved public/hero-truck-perfect.jpg"
$img.Dispose()
