$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Push-Location $root
try {
    & node "E:\makefun\bin\gshot.mjs" `
        "E:\makefun\work\news-image-1129-gb\build" "?" `
        "E:\makefun\work\news-image-1129-gb\build\raw.png" 1024 1024 90 2500
    if ($LASTEXITCODE -ne 0) { throw "Screenshot render failed: $LASTEXITCODE" }
    & python "E:\makefun\work\news-image-1129-gb\build\pack.py"
    if ($LASTEXITCODE -ne 0) { throw "PNG packing failed: $LASTEXITCODE" }
}
finally {
    Pop-Location
}
