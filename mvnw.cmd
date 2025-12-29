@echo off
REM Maven Wrapper Script for Windows
REM This script will download and use Maven automatically

setlocal

set MAVEN_VERSION=3.9.6
set MAVEN_HOME=%USERPROFILE%\.m2\wrapper\apache-maven-%MAVEN_VERSION%
set MAVEN_BIN=%MAVEN_HOME%\bin\mvn.cmd

REM Check if Maven wrapper is already installed
if exist "%MAVEN_BIN%" (
    echo Using Maven wrapper from %MAVEN_HOME%
    goto :run_maven
)

echo Maven wrapper not found. Downloading Maven %MAVEN_VERSION%...
echo.

REM Create wrapper directory
if not exist "%USERPROFILE%\.m2\wrapper" mkdir "%USERPROFILE%\.m2\wrapper"

REM Download Maven
set MAVEN_ZIP=%TEMP%\apache-maven-%MAVEN_VERSION%-bin.zip
set MAVEN_URL=https://archive.apache.org/dist/maven/maven-3/%MAVEN_VERSION%/binaries/apache-maven-%MAVEN_VERSION%-bin.zip

echo Downloading from %MAVEN_URL%...
powershell -Command "& {[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri '%MAVEN_URL%' -OutFile '%MAVEN_ZIP%'}"

if errorlevel 1 (
    echo Failed to download Maven
    exit /b 1
)

echo Extracting Maven...
powershell -Command "& {Expand-Archive -Path '%MAVEN_ZIP%' -DestinationPath '%USERPROFILE%\.m2\wrapper' -Force}"

if errorlevel 1 (
    echo Failed to extract Maven
    exit /b 1
)

echo Maven wrapper installed successfully!
echo.

:run_maven
REM Run Maven with all arguments
"%MAVEN_BIN%" %*

endlocal
