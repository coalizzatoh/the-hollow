# the hollow ★

Static community website at https://the-hollow-sigma.vercel.app/ (Vercel). Open index.html or run
`python -m http.server 8741 --bind 127.0.0.1` from this folder.

## Configuration

Edit config.js using double quotes and a permanent HTTPS Discord invitation.
Use a label to HTTPS URL mapping for socials. History is an archive total.
After edits run `python output/prepare.py` from the original local workspace.
The generator stays local. It writes the static invitation links, milestone,
metadata, schema, Markdown guide, llms.txt, sitemap and project robots policy.
Commit regenerated files together. Keep the public name and language consistent
with the editorial text. Refresh assets/share.png after branding changes.

## Search registration

Use the full project URL including the trailing slash as a URL-prefix property
in Google Search Console and as the site URL in Bing Webmaster Tools. Copy only
the public HTML verification meta content values to verification.google and
verification.bing. Leave them empty until issued. Regenerate and deploy before
confirming ownership. Submit the absolute sitemap.xml URL to both services.
Only the root /robots.txt controls crawling across the host. Do not overwrite
host rules when setting up a project. Search registration cannot guarantee
indexing or inclusion in AI answers.

## Artwork

Pet portraits are individual transparent 36 × 36 PNGs in assets/pets/. Keep filenames
when replacing them. Edit the pets list in site.js for display names and bios.
The illustration and canvas use the same 360 × 250 coordinate system.
EB Garamond and IBM Plex Mono are self-hosted under their included licenses.

## Release

After final review and invite verification, create a new public repository only
if the requested name is free. Check the staged file list. Vercel publishes main at the domain root.
Keep GitHub Pages as a secondary copy. Test the public invitation, anchors, assets,
social image and an unknown nested path. No build or API keys are needed.
Local tooling, browser reports and screenshots stay outside the release.