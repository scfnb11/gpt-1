param([string]$Kind = "stores", [string]$Month = "")
$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot
if (!(Get-Command node.exe -ErrorAction SilentlyContinue)) { throw "Install Node.js 22 LTS or newer." }
if ([int](node.exe -p "process.versions.node.split('.')[0]") -lt 22) { throw "Update Node.js to 22 or newer." }
$secret = Read-Host "LeadPlanet token (hidden)" -AsSecureString
$ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secret)
try {
    [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr) | node.exe ./check.cjs $Kind $Month
    $result = $LASTEXITCODE
} finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
    $secret.Dispose()
}
exit $result
