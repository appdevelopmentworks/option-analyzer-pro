@echo off
echo ========================================
echo Option Analyzer Pro - Initial Setup
echo ========================================
echo.
echo This script will automatically:
echo - Install Python packages
echo - Install Node.js packages
echo - Create environment files
echo.
pause
echo.

REM Check Python and Node.js
echo [Check] Verifying required tools...
echo.

python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python not found
    echo Please install Python 3.11 or higher
    echo https://www.python.org/downloads/
    pause
    exit /b 1
)
echo [OK] Python found
python --version

node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js not found
    echo Please install Node.js 20 or higher
    echo https://nodejs.org/
    pause
    exit /b 1
)
echo [OK] Node.js found
node --version

npm --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm not found
    pause
    exit /b 1
)
echo [OK] npm found
npm --version

echo.
echo ========================================
echo [1/4] Backend Setup
echo ========================================
echo.

REM Navigate to backend directory
cd backend
if errorlevel 1 (
    echo [ERROR] backend directory not found
    pause
    exit /b 1
)

REM Create virtual environment (optional)
echo Do you want to create a virtual environment? (Recommended)
echo Y: Create (Recommended)
echo N: Skip
choice /c YN /n /m "Choose [Y/N]: "
if errorlevel 2 goto skip_venv
if errorlevel 1 goto create_venv

:create_venv
echo.
echo [1-1] Creating Python virtual environment...
python -m venv venv
if errorlevel 1 (
    echo [ERROR] Failed to create virtual environment
    pause
    exit /b 1
)
echo [OK] Virtual environment created

echo.
echo [1-2] Activating virtual environment...
call venv\Scripts\activate.bat
if errorlevel 1 (
    echo [WARNING] Failed to activate virtual environment
    echo Installing to global environment
)
goto install_backend

:skip_venv
echo Skipped virtual environment creation

:install_backend
echo.
echo [1-3] Installing Python packages...
echo This may take a few minutes...
pip install -r requirements.txt
if errorlevel 1 (
    echo [ERROR] Failed to install packages
    pause
    exit /b 1
)
echo [OK] Python packages installed

REM Create .env file
echo.
echo [1-4] Creating environment file...
if not exist .env (
    copy .env.example .env
    echo [OK] .env file created
) else (
    echo [SKIP] .env file already exists
)

cd ..

echo.
echo ========================================
echo [2/4] Frontend Setup
echo ========================================
echo.

REM Navigate to frontend directory
cd frontend
if errorlevel 1 (
    echo [ERROR] frontend directory not found
    pause
    exit /b 1
)

echo [2-1] Installing Node.js packages...
echo This may take a few minutes...
call npm install
if errorlevel 1 (
    echo [ERROR] Failed to install packages
    pause
    exit /b 1
)
echo [OK] Node.js packages installed

REM Create .env.local file
echo.
echo [2-2] Creating environment file...
if not exist .env.local (
    copy .env.example .env.local
    echo [OK] .env.local file created
) else (
    echo [SKIP] .env.local file already exists
)

cd ..

echo.
echo ========================================
echo [3/4] Creating Data Directories
echo ========================================
echo.

REM Create data directory
if not exist backend\data (
    mkdir backend\data
    echo [OK] backend\data directory created
) else (
    echo [SKIP] backend\data directory already exists
)

if not exist backend\data\favorites.json (
    echo [] > backend\data\favorites.json
    echo [OK] favorites.json created
) else (
    echo [SKIP] favorites.json already exists
)

if not exist backend\data\portfolios.json (
    echo [] > backend\data\portfolios.json
    echo [OK] portfolios.json created
) else (
    echo [SKIP] portfolios.json already exists
)

if not exist backend\data\settings.json (
    echo {"risk_free_rate":0.04478,"volatility_period":20,"binomial_steps":100,"theme":"light"} > backend\data\settings.json
    echo [OK] settings.json created
) else (
    echo [SKIP] settings.json already exists
)

echo.
echo ========================================
echo [4/4] Setup Complete!
echo ========================================
echo.
echo All setup completed successfully!
echo.
echo Next steps:
echo 1. Run start.bat to launch the app
echo 2. Open http://localhost:3000 in your browser
echo.
echo For more information, see README.md
echo.
echo ========================================
pause
