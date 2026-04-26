$ErrorActionPreference = "Stop"

Write-Host "Installing Java 17 via Winget..." -ForegroundColor Cyan
winget install Microsoft.OpenJDK.17 --silent --accept-package-agreements --accept-source-agreements

Write-Host "Setting JAVA_HOME..." -ForegroundColor Cyan
$javaDir = (Get-ChildItem "C:\Program Files\Microsoft\jdk-17*" | Select-Object -First 1).FullName
[Environment]::SetEnvironmentVariable("JAVA_HOME", $javaDir, "User")
$env:JAVA_HOME = $javaDir

Write-Host "Building APK..." -ForegroundColor Cyan
cd android
.\gradlew.bat assembleDebug

Write-Host "Build Complete!" -ForegroundColor Green
$apkPath = "$PWD\app\build\outputs\apk\debug\app-debug.apk"
Write-Host "Your APK is ready at: $apkPath" -ForegroundColor Green
