# Deploy Sol 3556 on Netlify

The site is static and already assembled in `public/`. The root `netlify.toml` sets the publish directory and leaves the build command empty. There are no runtime environment variables, API keys, functions or external font dependencies.

The configuration omits developer dependencies and install scripts during Netlify's npm installation and disables asset post-processing to preserve the public files' exact bytes. Browser testing dependencies are installed locally with the documented `npm ci` command; they are not needed to serve the published files.

## Current deployment

Production: https://sol-3556.netlify.app. Netlify project `sol-3556` belongs to `cambrianminds` and was created and deployed through the Netlify CLI on November 30, 2026. Git continuous deployment is not connected; pushing to GitHub alone does not deploy this site.

From this repository, after verification, deploy an approved update with:

```powershell
netlify deploy --prod --dir public --no-build
```

The local checkout is linked to project `17927eb8-a32f-497d-b5bf-2eca304bbddd`. For a fresh checkout, run `netlify link --id 17927eb8-a32f-497d-b5bf-2eca304bbddd` first.

The project's HTML Pretty URLs setting is disabled as well as the file-based post-processing settings. Manual CLI uploads use that project setting; preserve it to avoid rewriting HTML links and changing published file hashes.

## Optional GitHub continuous deployment

In Netlify, choose to import an existing project from GitHub and select **CambrianMinds/sol-3556-site**.

Use these settings:

| Setting | Value |
|---|---|
| Production branch | `master` |
| Base directory | Repository root; leave blank |
| Build command | Leave blank |
| Publish directory | `public` |

The committed configuration supplies the build settings. The website has real `index.html` files at `/` and `/review/`; no single-page-app fallback redirect is needed. Publish only `public/`, rather than the entire repository: tools, developer dependencies, source documents and QA are not website resources.

Connecting and confirming the initial deploy will publish the site. With Git continuous deployment connected, subsequent pushes to `master` can trigger a production deploy. Repository creation and configuration preparation do not themselves create or deploy a Netlify project.

## Manual upload option

For a manual static upload, select the `public/` folder. It contains the source images, prediction data, papers and actual frozen research ZIP; all links are relative. Uploading this directory publishes its contents.

## Verification

Before deployment:

```powershell
python tools/verify_bundle.py
npm ci --ignore-scripts
npm test
```

After an authorized deploy, check the main page, `/review/`, the three prediction steps, mobile image stacking, checksum copying and the research ZIP download. The archive must remain 21,645,717 bytes with SHA-256:

```text
a935946965fc7107b941192953abdcd12c8089598b46b5005f177f59f9dda35d
```

Netlify's local linking state belongs in `.netlify/`, which is ignored. It must not be committed.

Reference: [Netlify file-based configuration](https://docs.netlify.com/build/configure-builds/file-based-configuration/).
