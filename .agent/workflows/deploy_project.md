---
description: Automatically setup and deploy the project to GitHub and Netlify
---

1. Check if `scripts/setup_deploy.ps1` exists.
2. Run the deployment script:
   ```powershell
   ./scripts/setup_deploy.ps1
   ```
   **Note**: This script may be interactive. Please follow the prompts in the terminal to:
   - Authenticate with GitHub (if needed)
   - Create the repository (public/private)
   - Link the site to Netlify

3. Verify the deployment:
   - Check if the site is live.
   - Run `netlify status` to see the site URL.
