# PowerShell script to setup and deploy project
$ErrorActionPreference = "Continue"

function Assert-Command ($command, $installMsg) {
    if (-not (Get-Command $command -ErrorAction SilentlyContinue)) {
        Write-Error "ERROR: $command is not installed. $installMsg"
        exit 1
    }
}

Write-Host "Starting Deployment Automation..." -ForegroundColor Cyan

# 1. Check Prerequisites
Assert-Command "git" "Please install Git."
Assert-Command "netlify" "Please install Netlify CLI: 'npm install -g netlify-cli'"

# 2. Git Initialization & Commit
if (-not (Test-Path ".git")) {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
}

# Check for changes
$status = git status --porcelain
if ($status) {
    Write-Host "Changes detected." -ForegroundColor Yellow
    $msg = Read-Host "Enter commit message (Press Enter for 'Update via automation')"
    if ([string]::IsNullOrWhiteSpace($msg)) {
        $msg = "Update via automation"
    }
    git add .
    git commit -m "$msg"
    Write-Host "Changes committed." -ForegroundColor Green
} else {
    Write-Host "No local changes to commit." -ForegroundColor Green
}

# 3. GitHub Setup
$remote = git remote get-url origin 2>$null
if (-not $remote) {
    Write-Host "No remote 'origin' found." -ForegroundColor Yellow
    
    $hasGh = (Get-Command "gh" -ErrorAction SilentlyContinue)
    $choice = "M"
    
    if ($hasGh) {
        $choice = Read-Host "Create GitHub repo automatically with 'gh'? (Y/n)"
        if ($choice -eq "" -or $choice -eq "Y" -or $choice -eq "y") {
            Write-Host "Creating public repository..." -ForegroundColor Cyan
            # gh repo create with --source=. will add the remote automatically
            gh repo create --public --source=. --push
            $remote = git remote get-url origin
        } else {
            $choice = "M"
        }
    }
    
    if ($choice -eq "M") {
        $repoUrl = Read-Host "Enter the GitHub Repository URL (create it manually at https://github.com/new)"
        if (-not [string]::IsNullOrWhiteSpace($repoUrl)) {
            git remote add origin $repoUrl
            git branch -M main
            $remote = $repoUrl
        } else {
            Write-Warning "No URL provided. Pushing will fail."
        }
    }
} else {
    Write-Host "Remote 'origin' exists: $remote" -ForegroundColor Green
}

# 4. Push to Remote
if ($remote) {
    Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
    git push -u origin main
}

# 5. Netlify Setup
Write-Host "Linking to Netlify..." -ForegroundColor Cyan
# 'netlify init' interacts with the user to link repo or site
cmd /c "netlify init"

Write-Host "Deployment complete!" -ForegroundColor Green
