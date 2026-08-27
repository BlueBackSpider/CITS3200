$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "========================================"
Write-Host " Lionfish React Build"
Write-Host "========================================"
Write-Host ""

# --------------------------------------------
# 1. Compile Java backend
# --------------------------------------------

Write-Host "Compiling Java backend..."

mvn -f api/pom.xml clean compile

if ($LASTEXITCODE -ne 0) {
    Write-Error "Java backend compilation failed."
    exit 1
}

Write-Host "Java backend compiled successfully."
Write-Host ""


# --------------------------------------------
# 2. Attempt to fetch PURE data
# --------------------------------------------

Write-Host "Attempting to retrieve researcher data..."

mvn -f api/pom.xml exec:java "-Dexec.mainClass=PureApiToJson"

$generatedFile = "api/data/researchers.json"
$frontendFile = "react-version/src/data/researchers.json"

if (Test-Path $generatedFile) {
    try {
        $json = Get-Content $generatedFile -Raw | ConvertFrom-Json

        $count = @($json).Count

        if ($count -gt 0) {
            Write-Host "Retrieved $count researchers."

            Copy-Item `
                $generatedFile `
                $frontendFile `
                -Force

            Write-Host "React researcher data updated."
        }
        else {
            Write-Warning "PURE export returned 0 researchers."
            Write-Warning "Existing React researcher data has NOT been changed."
        }
    }
    catch {
        Write-Warning "Generated researcher file could not be parsed."
        Write-Warning "Existing React researcher data has NOT been changed."
    }
}
else {
    Write-Warning "No generated researcher file found."
    Write-Warning "Existing React researcher data has NOT been changed."
}

Write-Host ""


# --------------------------------------------
# 3. Install React dependencies
# --------------------------------------------

Write-Host "Installing React dependencies..."

Push-Location react-version

npm install

if ($LASTEXITCODE -ne 0) {
    Pop-Location
    Write-Error "npm install failed."
    exit 1
}

Write-Host ""


# --------------------------------------------
# 4. Build React application
# --------------------------------------------

Write-Host "Building React frontend..."

npm run build

if ($LASTEXITCODE -ne 0) {
    Pop-Location
    Write-Error "React build failed."
    exit 1
}

Pop-Location


Write-Host ""
Write-Host "========================================"
Write-Host " Build successful"
Write-Host "========================================"
Write-Host ""
Write-Host "Production output:"
Write-Host "react-version/dist/"
Write-Host ""