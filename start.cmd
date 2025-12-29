@echo off
REM Quick start script for the Chat Application

echo ========================================
echo   WebSocket Chat Application
echo ========================================
echo.

REM Check if Java is installed
java -version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Java is not installed or not in PATH
    echo Please install Java 17 or higher from:
    echo https://www.oracle.com/java/technologies/downloads/
    pause
    exit /b 1
)

echo [1/3] Building the application...
echo.
call mvnw.cmd clean install -DskipTests

if errorlevel 1 (
    echo.
    echo ERROR: Build failed!
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Build successful!
echo ========================================
echo.
echo [2/3] Starting the server...
echo.
echo The application will be available at:
echo   http://localhost:8080
echo.
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

call mvnw.cmd spring-boot:run
