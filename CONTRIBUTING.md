# Contributing to the Micro website

A clearer guide, a corrected shortcut or a better screenshot can help someone find their way around Micro. Website changes belong in [www](https://github.com/MicroBrowser/www). Changes to the Windows app belong in [Micro](https://github.com/MicroBrowser/Micro).

## Set up your fork

[Fork www](https://github.com/MicroBrowser/www/fork), then clone your fork using one of the following commands. Replace YOUR_USERNAME with your GitHub username.

```sh
# HTTPS
git clone https://github.com/YOUR_USERNAME/www.git

# SSH
git clone git@github.com:YOUR_USERNAME/www.git

# GitHub CLI
gh repo clone YOUR_USERNAME/www
```

Use a current Node.js LTS release and npm. Choose a short, lowercase branch name that describes the change, such as `docs/update-split-view` or `fix/mobile-navigation`.

```sh
cd www
git switch -c docs/update-split-view
npm ci
npm run dev
```

Open [localhost:3398](http://localhost:3398). The site uses npm and the checked-in `package-lock.json`.

## Find the right files

| Change | Where to start |
| --- | --- |
| User guides and docs search | [Guides](content/guides.ts) and [workspace guides](content/workspace-guides.ts) supply the static pages and search index. |
| Keyboard shortcuts | Check [shortcut data](content/shortcuts.json) against the [browser bindings](https://github.com/MicroBrowser/Micro/blob/main/src/browser/shortcuts.ts). |
| Feature descriptions | Edit the [feature catalog](content/features.ts). Check the interactive demos on [/features](http://localhost:3398/features). |
| Homepage | Start with the [homepage sections](components/home/sections). Update light and dark screenshots together in [previews](public/previews) and [demo](public/demo). Use sample data only. |
| Release notes | Edit the [release notes section](components/release-notes/sections/MainContentSection.tsx). |
| Blog | Add the newest entry first in [posts](content/posts.ts). Give it a unique slug, a publication date in `YYYY-MM-DD` format, an existing preview and a related guide slug. |

## Check your change

- For Markdown, check the links and preview the formatting on GitHub.
- For design changes, follow the [design guide](brand/README.md). Check narrow and wide layouts, both themes and keyboard navigation.
- For a new post, check the article, [blog index](http://localhost:3398/blog), [RSS feed](http://localhost:3398/blog/feed.xml) and [sitemap](http://localhost:3398/sitemap.xml).
- For changes to routes or generated pages, stop the development server and preview a production build with `npm run build` followed by `npm start`. The preview uses port 3398. The canonical URL defaults to `https://microbrowser.app`. Set `SITE_URL` at build time only if the canonical domain changes.

## Open a pull request

Use [Conventional Commits](https://www.conventionalcommits.org/). Write the summary in English, start with a lowercase type such as `docs`, `fix` or `feat`, and leave off the final period.

For example, after editing a guide, stage the file you changed and review the diff.

```sh
git add content/guides.ts
git diff --cached
git commit -m "docs: explain how to open split view"
git push -u origin docs/update-split-view
```

We recommend [signing commits](https://docs.github.com/en/authentication/managing-commit-signature-verification/signing-commits). Once signing is configured, use `git commit -S` in the commit step.

Open a pull request against `MicroBrowser/www` on `main`. Describe what changed, link the affected pages and list the checks you ran. Include before and after screenshots for visual changes, with personal details removed.
