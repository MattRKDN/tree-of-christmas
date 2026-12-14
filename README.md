# Tree of Christmas

A decorating game: design a Christmas tree, wrap presents to go under it, and build a toy train that circles the base.

## Files

- `index.html` is the app. It is the source for everything else.
- `docs/index.html` is the web copy that GitHub Pages serves. Do not edit it by hand.
- `build.js` makes `docs/index.html` from `index.html`.
- `server.js` runs the app on this computer at http://localhost:5190.
- `Play Tree of Christmas.cmd` starts the local server and opens the app.

## After changing the app

```
node build.js
git add -A
git commit -m "Update the app"
git push
```

The website updates a minute or two after the push.
