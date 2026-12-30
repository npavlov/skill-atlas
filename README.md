# Skills Atlas

A map of 221 technical and management skills for engineering leaders, grouped into 61 topics and 8 sectors.

- **List** and zoomable **Circle** views
- Gold, Silver and Bronze show what to learn first, what builds depth and what is a specialization
- Progress, dates and notes stay in the browser; use **Backup** to export or import them
- Installs as an app and works offline

## Run locally

On a Mac, open `Open Skills Atlas.command` (needs Python 3). Anywhere else:

```sh
python3 -m http.server 18761 --directory app
```

There is no build step. The site is the `app` folder. After changing a file in it, raise the version in `cacheName` in `app/sw.js` so installed copies offer the update.
