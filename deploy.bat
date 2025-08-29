@echo off
echo 💖 Romantic Website Deployment Helper
echo ======================================
echo.

echo Starting local server for testing...
echo Your website will be available at: http://localhost:8000
echo Press Ctrl+C to stop the server
echo.

REM Try Python first, then Node.js, then PHP
python -m http.server 8000 2>nul
if %errorlevel% neq 0 (
    echo Python not found, trying Node.js...
    npx serve . --port 8000 2>nul
    if %errorlevel% neq 0 (
        echo Node.js not found, trying PHP...
        php -S localhost:8000 2>nul
        if %errorlevel% neq 0 (
            echo No server found. Please install Python, Node.js, or PHP.
            echo Or simply open index.html in your browser.
            pause
        )
    )
)
