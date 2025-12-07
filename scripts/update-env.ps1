# PowerShell script to update .env file with database credentials
$envPath = Join-Path $PSScriptRoot "..\.env"

Write-Host "`n🔧 Updating .env file with database credentials...`n" -ForegroundColor Cyan

# Get password from user
$password = Read-Host "Enter your PostgreSQL password" -AsSecureString
$passwordPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
    [Runtime.InteropServices.Marshal]::SecureStringToBSTR($password)
)

# Build DATABASE_URL
$databaseUrl = "postgresql://postgres:$passwordPlain@localhost:5432/Exequon1?schema=public&sslmode=prefer"

# Read existing .env or create new
if (Test-Path $envPath) {
    $content = Get-Content $envPath -Raw
} else {
    $content = ""
}

# Update or add DATABASE_URL
if ($content -match 'DATABASE_URL=') {
    $content = $content -replace 'DATABASE_URL="[^"]*"', "DATABASE_URL=`"$databaseUrl`""
} else {
    if ($content -and -not $content.EndsWith("`n")) {
        $content += "`n"
    }
    $content += "DATABASE_URL=`"$databaseUrl`"`n"
}

# Write back
$content | Out-File -FilePath $envPath -Encoding utf8 -NoNewline

Write-Host "`n✅ .env file updated successfully!`n" -ForegroundColor Green
Write-Host "DATABASE_URL configured with:" -ForegroundColor Cyan
Write-Host "  Database: Exequon1" -ForegroundColor White
Write-Host "  Username: postgres" -ForegroundColor White
Write-Host "  Host: localhost:5432" -ForegroundColor White
Write-Host "  SSL Mode: prefer`n" -ForegroundColor White

Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Test connection: node scripts/check-db-connection.js" -ForegroundColor White
Write-Host "2. Run migrations: npx prisma migrate dev" -ForegroundColor White
Write-Host "3. Seed test data: npx tsx prisma/seed.ts`n" -ForegroundColor White





