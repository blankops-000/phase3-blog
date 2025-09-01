#!/bin/bash

echo "========================================="
echo "TechInsight Blog - GitHub Push Helper"
echo "========================================="
echo ""

# Check if repository exists
echo "Current git status:"
git status --short
echo ""

# Show current remote
echo "Current remote repository:"
git remote -v
echo ""

# If you want to change the repository URL, uncomment and modify this line:
# git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

echo "Attempting to push to GitHub..."
echo ""

# Push to GitHub
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================="
    echo "SUCCESS! Code pushed to GitHub!"
    echo "========================================="
    echo ""
    echo "Your repository is now available at:"
    git remote get-url origin
    echo ""
    echo "Next steps:"
    echo "1. Visit your GitHub repository"
    echo "2. Verify all files are uploaded"
    echo "3. Update repository description if needed"
    echo "4. Add topics/tags for better discoverability"
    echo ""
else
    echo ""
    echo "========================================="
    echo "PUSH FAILED - Repository may not exist"
    echo "========================================="
    echo ""
    echo "Please:"
    echo "1. Create the repository on GitHub first"
    echo "2. Make sure the repository URL is correct"
    echo "3. Check your GitHub credentials"
    echo ""
    echo "Current remote URL:"
    git remote get-url origin
    echo ""
fi