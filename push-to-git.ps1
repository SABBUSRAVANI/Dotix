param(
  [string]$Message = "Update project",
  [string]$Remote  = "origin",
  [string]$Branch  = "main"
)

# initialize repo if needed
if (-not (Test-Path ".git")) {
  git init
  Write-Host "Initialized git repository."
}

git add -A

# try normal commit; if no changes allow empty commit so push still occurs
git commit -m $Message 2>$null
if ($LASTEXITCODE -ne 0) {
  git commit --allow-empty -m $Message
}

# ensure remote exists
git remote get-url $Remote 2>$null
if ($LASTEXITCODE -ne 0) {
  Write-Host "Remote '$Remote' not found. Add it with:"
  Write-Host "  git remote add $Remote <repository-url>"
  exit 1
}

# ensure branch name
$currentBranch = git rev-parse --abbrev-ref HEAD 2>$null
if ($currentBranch -eq "HEAD") {
  git branch -M $Branch
  $currentBranch = $Branch
}

git push $Remote $currentBranch
if ($LASTEXITCODE -eq 0) { Write-Host "Pushed to $Remote/$currentBranch" } else { Write-Host "Push failed." ; exit 1 }
