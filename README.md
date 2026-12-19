# Toyo Bunko database index

The page at <https://toyobunko-lab.jp/app/>, which lists the research databases of the Toyo Bunko published under that path. Japanese at `/app/`, English at `/app/en/`.

Static site built with Astro and [toyo-ui](https://github.com/toyo-bunko/toyo-ui), the shared design system.

## Development

```
npm ci
npm run dev      # http://localhost:3131/app/
npm run build    # writes dist/
```

## Adding a database

Add an entry to `src/apps.ts` and its image to `src/assets/`.

## Deployment

```
npm run build
zsh scripts/deploy.zsh           # dry run: lists what would be sent
zsh scripts/deploy.zsh --apply   # sends the files
```

The connection settings are read from 1Password at run time.

**Never use `rsync --delete` here.** The destination also holds the databases themselves, and they would be removed. Generated files are limited to `index.html`, `en/` and `_index/`; the script stops if the build contains anything else.

## Images

The images in `src/assets/` are not covered by the licence of the code. They show materials held by the Toyo Bunko, except `epidemic.png`, a screen of the Epidemic Chronology Database (map © OpenStreetMap contributors).
