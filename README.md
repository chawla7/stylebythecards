# Style by the Cards

A free, mobile-friendly Major Arcana tarot reading site. It is plain HTML, CSS, and JavaScript, with no build step or client-side secrets. Static site files and the supplied logo and portrait are in `public/`; Cloudflare Pages Functions remain in the repository-root `functions/` directory.

## Publish with Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare, choose **Workers & Pages → Create → Pages → Connect to Git** and select this repository.
3. Leave the build command empty and set the build output directory to `public`. Keep the project root at the repository root.
4. Deploy. Pages serves files from `public/` and discovers the `/api/interpret` Pages Function from the root `functions/` directory.

For local preview with Wrangler, serve the Pages output directory and the root Pages Function together:

```sh
npx wrangler pages dev public
```

For a manual deployment, run:

```sh
npx wrangler pages deploy public --project-name <your-cloudflare-pages-project-name>
```

## Readings

The page includes all 22 Major Arcana, a date-stable daily card, one-card and three-card spreads, and prewritten general, love, and career interpretations. A question stays in the browser and is used only to frame a reflective prompt. Shuffling and drawing work without an account or external service.

## Optional server-side AI

`functions/api/interpret.js` is an optional Cloudflare Pages Function scaffold. It validates the reading request and uses the Cloudflare Workers AI binding only when one is configured. It is not called by the current interface; the prewritten readings remain the default. To enable the endpoint later, add an `AI` Workers AI binding to the Pages project in Cloudflare. No API key or private credential belongs in the browser. Keep the app's prewritten readings available if the binding is absent.

## Privacy and support

The app does not require login, persist questions, or send reading questions to a server. Tarot text is offered for personal reflection, not as a prediction or professional advice.