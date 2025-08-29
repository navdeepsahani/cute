#!/bin/bash

echo "💖 Romantic Website Deployment Helper"
echo "======================================"
echo

echo "Starting local server for testing..."
echo "Your website will be available at: http://localhost:8000"
echo "Press Ctrl+C to stop the server"
echo

# Try Python first, then Node.js, then PHP
if command -v python3 &> /dev/null; then
    echo "Using Python 3..."
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "Using Python..."
    python -m http.server 8000
elif command -v npx &> /dev/null; then
    echo "Using Node.js..."
    npx serve . --port 8000
elif command -v php &> /dev/null; then
    echo "Using PHP..."
    php -S localhost:8000
else
    echo "No server found. Please install Python, Node.js, or PHP."
    echo "Or simply open index.html in your browser."
    read -p "Press Enter to continue..."
fi
