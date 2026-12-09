$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$root = Join-Path (Get-Location) '3기획안/2디자인 분석/2027트렌드조사_팀원/인쇄디자인_이미지'
$items = Get-Content -Encoding UTF8 -LiteralPath (Join-Path $root 'manifest.json') -Raw | ConvertFrom-Json
$font = [System.Drawing.Font]::new('Arial', 11)
$brush = [System.Drawing.Brushes]::Black
$details = @()
for ($start = 0; $start -lt $items.Count; $start += 30) {
    $bmp = [System.Drawing.Bitmap]::new(1500, 1260)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.Clear([System.Drawing.Color]::White)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    for ($j=0; $j -lt 30 -and ($start+$j) -lt $items.Count; $j++) {
        $a=$items[$start+$j]; $x=($j%5)*300; $y=[Math]::Floor($j/5)*210
        try {
            $img = [System.Drawing.Image]::FromFile((Join-Path $root $a.filename))
            $ratio = [Math]::Min(290/$img.Width, 180/$img.Height)
            $w=[int]($img.Width*$ratio); $h=[int]($img.Height*$ratio)
            $g.DrawImage($img, [int]($x+(290-$w)/2),[int]$y,$w,$h)
            $details += @{id=$a.id;filename=$a.filename;width=$img.Width;height=$img.Height;bytes=(Get-Item -LiteralPath (Join-Path $root $a.filename)).Length}
            $img.Dispose()
        } catch { $g.DrawString('WebP / inspect separately',$font,$brush,$x+5,$y+65) }
        $g.DrawString("$($a.id) $($a.filename)",$font,$brush,$x+5,$y+183)
    }
    $bmp.Save((Join-Path $root ("contact-{0:00}.jpg" -f ($start/30))),[System.Drawing.Imaging.ImageFormat]::Jpeg)
    $g.Dispose(); $bmp.Dispose()
}
$details | ConvertTo-Json | Set-Content -Encoding UTF8 -LiteralPath (Join-Path $root 'dimensions.json')
$font.Dispose()
Write-Output "Dimension records: $($details.Count)"
