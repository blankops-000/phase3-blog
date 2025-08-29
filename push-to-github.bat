@echo off
echo ========================================
echo TechInsight Blog - GitHub Push Script
echo ========================================
echo.

REM Check if we're in the right directory
if not exist "app.py" (
    echo Error: app.py not found. Make sure you're in the project directory.
    pause
    exit /b 1
)

echo Current repository status:
git status
echo.

REM Prompt for GitHub repository URL
set /p REPO_URL="Enter your GitHub repository URL (https://github.com/username/repo.git): "

if "%REPO_URL%"=="" (
    echo Error: Repository URL cannot be empty.
    pause
    exit /b 1
)

echo.
echo Adding GitHub repository as remote origin...
git remote add origin %REPO_URL%

echo.
echo Setting main branch and pushing to GitHub...
git branch -M main
git push -u origin main

echo.
if %ERRORLEVEL% EQU 0 (
    echo ========================================
    echo SUCCESS! Your code has been pushed to GitHub!
    echo ========================================
    echo.
    echo Your repository is now available at:
    echo %REPO_URL%
    echo.
    echo You can now:
    echo 1. View your code on GitHub
    echo 2. Share the repository URL
    echo 3. Enable GitHub Pages if desired
    echo 4. Add collaborators
    echo.
) else (
    echo ========================================
    echo ERROR: Failed to push to GitHub
    echo ========================================
    echo.
    echo Common solutions:
    echo 1. Make sure the repository URL is correct
    echo 2. Check your GitHub credentials
    echo 3. Ensure the repository exists on GitHub
    echo 4. Try using SSH instead of HTTPS
    echo.
)

pause