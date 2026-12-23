# MicroBrowser

The Next.js website for [MicroBrowser](https://microbrowser.vercel.app), a desktop browser for Windows.

## Brand and design

See the [website design guide](brand/README.md) for visual references, layout decisions, typography, colors and review checks.

## Development

Run `npm ci` and `npm run dev`, then open [localhost:3398](http://localhost:3398).

## Production

Run `npm run build` followed by `npm start` to preview the production build.

## Documentation

Edit guides in content/guides.ts and key bindings in content/shortcuts.json. The static /docs routes and search index use this content. Edit the Features catalog in content/features.ts. Check shortcuts against src/browser/shortcuts.ts in Micro.

The homepage uses light and dark MicroBrowser screenshots from `public/previews` and `public/demo`. Refresh both versions together with sample data only. Interactive demos live on the Features page.

Edit the public guides in content/guides.ts and content/workspace-guides.ts. The [browser learning repository](https://github.com/MicroBrowser/browser-internals-learning) contains browser fundamentals, implementation guides and the interactive Canvas.

## Publishing posts

Add the newest post first in content/posts.ts. Use a unique URL slug, the publication date in YYYY-MM-DD format, an existing preview and a related guide slug. The build generates the index, article pages, RSS feed and sitemap. Set SITE_URL at build time if the canonical domain changes from https://microbrowser.vercel.app.
