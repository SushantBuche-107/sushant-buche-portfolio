# Deployment

The portfolio uses the Vite preset on Vercel. Use Node 24 and deploy the output of `npm run build` from `dist/`. Use the setup table in [README.md](../README.md) for the optional form and analytics integrations.

## Build outputs

- `dist/index.html` serves the home page.
- Each known route has its own HTML head in `dist/<route>/index.html`. Serve those files on clean URLs so link previews receive per-page metadata.
- `dist/404.html` provides the noindex fallback.
- `dist/rss.xml` and `dist/robots.txt` are generated on every build. A configured production origin also generates `dist/sitemap.xml`.
- `dist/draco/` contains the local Three.js decoder. The desktop scene loads it with the wheat emblem.

Set `VITE_SITE_URL` for a custom canonical domain. In Vercel builds, the platform's production-project host can fill this field. Set client flags and server credentials separately in the deployment environment, then trigger a build.

## Static hosts

Serve `dist/` over HTTPS. Preserve existing assets and route-specific index files before applying an SPA fallback. Use a short lifetime for HTML and immutable caching for fingerprinted assets. The example Netlify headers include the content security policy needed for the 3D decoder. Provider-backed forms require the Vercel function routes or an equivalent backend.

## Verify after deployment

1. Open an article and a project URL directly, including in a browser with JavaScript off to inspect their metadata.
2. Check the canonical URL, social image dimensions, robots directives, RSS, and sitemap against the intended public host.
3. Check the 2D and 3D hero paths and the keyboard navigation in both themes.
4. If enabled, send a message and complete a newsletter confirmation with a test address.
5. Run Lighthouse on mobile and desktop using the production URL and record the browser, device, and throttle settings.
