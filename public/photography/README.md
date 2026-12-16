# Photography — Shoaib's own captures

Originals live here locally (`01.jpg` … `42.jpg`, max 1600px, sRGB JPEG)
with WebP thumbnails in `thumbs/`. Add a photo by dropping the file here,
generating a 640px WebP thumb, and adding one entry to the `PHOTOS` array
in `app/data/portfolio.js`:

```js
{ src:'photography/43.jpg', title:'...', caption:'...', meta:'...', moods:['Street'] },
```

The gallery grid (progressive, 12 at a time), mood filters and lightbox
render automatically. Never stock — only Shoaib's captures.

Deployed-repo note: the deploy bundle stores the originals once, in the
exported `photography/` folder at the repo root, and keeps only this README
under `public/photography/`. Before building from a fresh clone of the
deployed repo, copy root `photography/` into `public/photography/`.
