$ErrorActionPreference = 'Stop'

$ProjectRoot = 'D:\T-Resume'
$PortableDir = Join-Path $ProjectRoot 'windows-portable'
$OutDir = Join-Path $ProjectRoot 'T简历-Windows便携版'
$WwwDir = Join-Path $OutDir 'www'
$DataDir = Join-Path $OutDir 'data'
$ExePath = Join-Path $OutDir 'T简历.exe'
$IcoPath = Join-Path $PortableDir 't-resume.ico'
$SourcePath = Join-Path $PortableDir 'TResumeLauncher.cs'
$CscPath = 'C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe'

if (-not (Test-Path $CscPath)) {
    throw "未找到 .NET Framework C# 编译器: $CscPath"
}

if (-not (Test-Path $SourcePath)) {
    throw "未找到启动器源码: $SourcePath"
}

function New-RoundedRectPath {
    param(
        [float]$X,
        [float]$Y,
        [float]$Width,
        [float]$Height,
        [float]$Radius
    )
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $d = $Radius * 2
    $path.AddArc($X, $Y, $d, $d, 180, 90)
    $path.AddArc($X + $Width - $d, $Y, $d, $d, 270, 90)
    $path.AddArc($X + $Width - $d, $Y + $Height - $d, $d, $d, 0, 90)
    $path.AddArc($X, $Y + $Height - $d, $d, $d, 90, 90)
    $path.CloseFigure()
    return $path
}

function New-AppIconBitmap {
    Add-Type -AssemblyName System.Drawing
    $bmp = New-Object System.Drawing.Bitmap 64, 64, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    try {
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
        $g.Clear([System.Drawing.Color]::Transparent)

        $bgBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 79, 70, 229))
        $whiteBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::White)
        $lineBrush1 = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 199, 210, 254))
        $lineBrush2 = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 165, 180, 252))
        $lineBrush3 = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 129, 140, 248))

        $bgPath = New-RoundedRectPath -X 1 -Y 1 -Width 62 -Height 62 -Radius 14
        $g.FillPath($bgBrush, $bgPath)

        # Bold "T" mark
        $tTop = New-RoundedRectPath -X 13 -Y 13 -Width 26 -Height 6 -Radius 3
        $tStem = New-RoundedRectPath -X 23 -Y 13 -Width 6 -Height 32 -Radius 3
        $g.FillPath($whiteBrush, $tTop)
        $g.FillPath($whiteBrush, $tStem)

        # Subtle resume lines
        $l1 = New-RoundedRectPath -X 36 -Y 25 -Width 15 -Height 4 -Radius 2
        $l2 = New-RoundedRectPath -X 36 -Y 33 -Width 15 -Height 4 -Radius 2
        $l3 = New-RoundedRectPath -X 36 -Y 41 -Width 11 -Height 4 -Radius 2
        $l4 = New-RoundedRectPath -X 13 -Y 49 -Width 38 -Height 4 -Radius 2
        $g.FillPath($lineBrush1, $l1)
        $g.FillPath($lineBrush1, $l2)
        $g.FillPath($lineBrush2, $l3)
        $g.FillPath($lineBrush3, $l4)

        $bgPath.Dispose()
        $tTop.Dispose()
        $tStem.Dispose()
        $l1.Dispose()
        $l2.Dispose()
        $l3.Dispose()
        $l4.Dispose()
        $bgBrush.Dispose()
        $whiteBrush.Dispose()
        $lineBrush1.Dispose()
        $lineBrush2.Dispose()
        $lineBrush3.Dispose()
    }
    finally {
        $g.Dispose()
    }
    return $bmp
}

function Write-PngIco {
    param(
        [System.Drawing.Bitmap]$Bitmap,
        [string]$DestinationPath
    )
    $ms = New-Object System.IO.MemoryStream
    try {
        $Bitmap.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
        $pngBytes = $ms.ToArray()
    }
    finally {
        $ms.Dispose()
    }

    $fs = New-Object System.IO.FileStream $DestinationPath, ([System.IO.FileMode]::Create), ([System.IO.FileAccess]::Write)
    $bw = New-Object System.IO.BinaryWriter $fs
    try {
        # ICONDIR (6 bytes)
        $bw.Write([UInt16]0)          # Reserved
        $bw.Write([UInt16]1)          # Type: 1 = ICO
        $bw.Write([UInt16]1)          # Count: 1 image
        # ICONDIRENTRY (16 bytes)
        $bw.Write([Byte]64)           # Width
        $bw.Write([Byte]64)           # Height
        $bw.Write([Byte]0)            # ColorCount
        $bw.Write([Byte]0)            # Reserved
        $bw.Write([UInt16]1)          # Planes
        $bw.Write([UInt16]32)         # BitCount
        $bw.Write([UInt32]$pngBytes.Length) # BytesInRes
        $bw.Write([UInt32]22)         # ImageOffset (6 + 16)
        # Image payload
        $bw.Write($pngBytes)
    }
    finally {
        $bw.Dispose()
        $fs.Dispose()
    }
}

function Write-ClassicIco {
    param(
        [System.Drawing.Bitmap]$Bitmap,
        [string]$DestinationPath
    )
    $hIcon = $Bitmap.GetHicon()
    $icon = [System.Drawing.Icon]::FromHandle($hIcon)
    $fs = New-Object System.IO.FileStream $DestinationPath, ([System.IO.FileMode]::Create), ([System.IO.FileAccess]::Write)
    try {
        $icon.Save($fs)
    }
    finally {
        $fs.Dispose()
        $icon.Dispose()
    }
}

Set-Location $ProjectRoot
Write-Host '[1/5] Building frontend web bundle (tsc -b && vite build)...'
& npm run build
if ($LASTEXITCODE -ne 0) {
    throw "npm run build failed with exit code $LASTEXITCODE"
}

Write-Host '[2/5] Generating Windows application icon...'
$iconBmp = New-AppIconBitmap
try {
    Write-PngIco -Bitmap $iconBmp -DestinationPath $IcoPath

    Write-Host '[3/5] Preparing portable app folder on Drive D...'
    Get-Process -Name 'T简历' -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Milliseconds 300

    New-Item -ItemType Directory -Path $OutDir -Force | Out-Null
    New-Item -ItemType Directory -Path $DataDir -Force | Out-Null

    if (Test-Path $WwwDir) {
        Remove-Item -Path $WwwDir -Recurse -Force
    }
    New-Item -ItemType Directory -Path $WwwDir -Force | Out-Null
    Copy-Item -Path (Join-Path $ProjectRoot 'dist\*') -Destination $WwwDir -Recurse -Force

    Write-Host '[4/5] Compiling native Windows launcher (T简历.exe)...'
    $cscArgs = @(
        '/nologo',
        '/target:winexe',
        '/optimize+',
        '/codepage:65001',
        '/utf8output',
        "/win32icon:$IcoPath",
        '/reference:System.Windows.Forms.dll',
        '/reference:System.Drawing.dll',
        "/out:$ExePath",
        $SourcePath
    )

    & $CscPath @cscArgs
    if ($LASTEXITCODE -ne 0) {
        Write-Warning 'PNG-in-ICO rejected by csc.exe; falling back to classic ICO format...'
        Write-ClassicIco -Bitmap $iconBmp -DestinationPath $IcoPath
        & $CscPath @cscArgs
        if ($LASTEXITCODE -ne 0) {
            throw "csc.exe failed with exit code $LASTEXITCODE"
        }
    }
}
finally {
    $iconBmp.Dispose()
}

Write-Host '[5/5] Writing Chinese user guide (使用说明.txt)...'
$readmeLines = @(
    'T简历（T-Resume）Windows 便携版使用说明',
    '======================================',
    '',
    '1. 如何打开使用',
    '   直接双击本文件夹内的「T简历.exe」，即可弹出独立桌面软件窗口，无需联网、无需安装任何运行环境。',
    '',
    '2. 数据安全与存放位置',
    '   - 你的所有简历内容、个人照片、以及自己填写的 AI API Key，全部保存在同目录下的「data」文件夹内。',
    '   - 所有文件均留在 D 盘，不会占用 C 盘空间，也不会上传到任何第三方服务器。',
    '',
    '3. 注意事项',
    '   - 请保持「T简历.exe」与「www」文件夹在同一个文件夹内，不要单独把 T简历.exe 移走。',
    '   - 如果想在桌面放一个快捷方式：右键「T简历.exe」 -> 发送到 -> 桌面快捷方式。',
    '',
    '4. 如何备份或换电脑使用',
    '   - 方法一：在软件右上角点击「导出 JSON 备份」，换电脑后点击「导入 JSON」即可恢复。',
    '   - 方法二：直接把整个「T简历-Windows便携版」文件夹拷到 U 盘或新电脑里即可继续使用。'
)
$utf8NoBom = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllLines((Join-Path $OutDir '使用说明.txt'), $readmeLines, $utf8NoBom)

Write-Host ''
Write-Host '=== Portable Windows App Build Complete ==='
Get-ChildItem $OutDir | Select-Object Name, Mode, Length
$exeInfo = Get-Item $ExePath
Write-Host ("EXE: {0} ({1} bytes)" -f $exeInfo.FullName, $exeInfo.Length)
