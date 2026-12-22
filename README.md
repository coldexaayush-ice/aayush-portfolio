# Aayush Chaudhary — Portfolio

A cinematic React + TypeScript + Vite portfolio.

## Run locally
```bash
npm install
npm run dev
```

## Edit on the website
Open your deployed portfolio and add `#admin` to the URL (for example, `https://your-site/#admin`). The Admin Studio lets you edit the portfolio content JSON and commit it directly to this repository.

For saving, create a **fine-grained personal access token** in GitHub settings:
- Resource owner: `coldexaayush-ice`
- Repository access: only `aayush-portfolio`
- Repository permissions: **Contents: Read and write**
Paste it into the Admin Studio only when saving. It is held in page memory, not saved in browser storage or committed to the repository. Revoke the token after editing if you no longer need it. Never share it.

The website's content is stored in `public/portfolio-content.json`. Keep the JSON valid. Projects use `n`, `title`, `type`, `desc`, `tags`, and `url`; skills is a list of strings.

## Notes
- The portfolio is static; GitHub Pages (or another host) must be configured separately for it to be publicly live.
- A successful save commits the content file to GitHub. Your host may take a short time to rebuild/redeploy.
- The starter projects and email are placeholders. Replace them with accurate details before publishing.
