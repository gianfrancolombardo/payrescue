---
name: deploy_to_netlify
description: Automates the deployment of a local project to GitHub and Netlify.
---

# Deploy to Netlify Skill

This skill automates the process of taking a local project, pushing it to a new GitHub repository, and deploying it to Netlify.

## Prerequisites

- **Git**: Must be installed and available in the terminal.
- **Node.js**: Must be installed (for Netlify CLI).
- **Netlify CLI**: Must be installed (`npm install -g netlify-cli`).
- **GitHub CLI (`gh`)**: Recommended for full automation.

## Instructions

1.  **Check for Deployment Script**:
    Check if `scripts/setup_deploy.ps1` exists in the project root.

2.  **Create Script (if missing)**:
    If the script does not exist, create it at `scripts/setup_deploy.ps1` with the following content:

    ```powershell
    # PowerShell script to setup and deploy project
    $ErrorActionPreference = "Continue"

    function Assert-Command ($command, $installMsg) {
        if (-not (Get-Command $command -ErrorAction SilentlyContinue)) {
            Write-Error "❌ $command is not installed. $installMsg"
            exit 1
        }
    }

    Write-Host "🚀 Starting Deployment Automation..." -ForegroundColor Cyan

    # 1. Check Prerequisites
    Assert-Command "git" "Please install Git."
    Assert-Command "netlify" "Please install Netlify CLI: 'npm install -g netlify-cli'"

    # 2. Git Initialization & Commit
    if (-not (Test-Path ".git")) {
        Write-Host "📦 Initializing Git repository..." -ForegroundColor Yellow
        git init
    }

    # Check for changes
    $status = git status --porcelain
    if ($status) {
        Write-Host "📝 Changes detected." -ForegroundColor Yellow
        $msg = Read-Host "💬 Enter commit message (Press Enter for 'Update via automation')"
        if ([string]::IsNullOrWhiteSpace($msg)) {
            $msg = "Update via automation"
        }
        git add .
        git commit -m "$msg"
        Write-Host "✅ Changes committed." -ForegroundColor Green
    } else {
        Write-Host "✅ No local changes to commit." -ForegroundColor Green
    }

    # 3. GitHub Setup
    $remote = git remote get-url origin 2>$null
    if (-not $remote) {
        Write-Host "⚠️  No remote 'origin' found." -ForegroundColor Yellow
        
        $hasGh = (Get-Command "gh" -ErrorAction SilentlyContinue)
        $choice = "M"
        
        if ($hasGh) {
            $choice = Read-Host "🤖 Create GitHub repo automatically with 'gh'? (Y/n)"
            if ($choice -eq "" -or $choice -eq "Y" -or $choice -eq "y") {
                Write-Host "octocat: Creating public repository..." -ForegroundColor Cyan
                # gh repo create with --source=. and --push handles the remote add and push
                gh repo create --public --source=. --push
                $remote = git remote get-url origin
            } else {
                $choice = "M"
            }
        }
        
        if ($choice -eq "M") {
            $repoUrl = Read-Host "🔗 Please paste your new GitHub Repository URL (create manually at github.com/new)"
            if (-not [string]::IsNullOrWhiteSpace($repoUrl)) {
                git remote add origin $repoUrl
                git branch -M main
                $remote = $repoUrl
            } else {
                Write-Warning "❌ No URL provided. Pushing will fail."
            }
        }
    } else {
        Write-Host "✅ Remote 'origin' exists: $remote" -ForegroundColor Green
    }

    # 4. Push to Remote
    if ($remote) {
        Write-Host "⬆️  Pushing to GitHub..." -ForegroundColor Cyan
        git push -u origin main
    }

    # 5. Netlify Setup
    Write-Host "⚡ Linking to Netlify..." -ForegroundColor Cyan
    cmd /c "netlify init"

    Write-Host "🎉 Deployment complete!" -ForegroundColor Green
    ```

3.  **Run the Script**:
    Execute the script using PowerShell:
    ```powershell
    ./scripts/setup_deploy.ps1
    ```

4.  **Verify Deployment**:
    - Run `netlify status` to check the site URL.
    - Visit the URL to confirm the site is live.
