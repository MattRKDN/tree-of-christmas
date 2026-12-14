# Tree of Christmas

A decorating game: design a Christmas tree, wrap presents to go under it, build a toy train that circles the base, and post the finished tree to a shared gallery.

## Files

- `index.html` is the app. It is the source for everything else.
- `docs/index.html` is the web copy that GitHub Pages serves. Do not edit it by hand.
- `build.js` makes `docs/index.html` from `index.html` and `cloud.json`.
- `cloud.json` holds the Supabase address, its public key and the shared login name. When it is present the app asks for the password and shows the gallery.
- `supabase/migrations` holds the database table and its access rules.
- `server.js` runs the app on this computer at http://localhost:5190.
- `Play Tree of Christmas.cmd` starts the local server and opens the app.

## How the lock works

- Everyone signs in with one shared password. It belongs to a single Supabase login, `family@tree-of-christmas.test`.
- The `trees` table only answers that login. The public key in `cloud.json` cannot read or write anything on its own.
- To change the password: Supabase dashboard, Authentication, Users, open the family user and set a new password.
- The page itself is public, so anyone can load it, but they only get the password screen.

## After changing the app

```
node build.js
git add -A
git commit -m "Update the app"
git push
```

The website updates a minute or two after the push.
