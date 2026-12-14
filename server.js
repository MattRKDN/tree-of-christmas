const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 5190;
const cloudFile = path.join(__dirname, 'cloud.json');
const head = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><style>body{margin:0}</style></head><body>';
const cloud = () => (fs.existsSync(cloudFile) ? '<script>window.TREE_CLOUD=' + JSON.stringify(JSON.parse(fs.readFileSync(cloudFile, 'utf8'))).replace(/</g, '\\u003c') + '</script>' : '');

http.createServer((req, res) => {
  fs.readFile(path.join(__dirname, 'index.html'), 'utf8', (err, page) => {
    if (err) {
      res.writeHead(500);
      res.end(String(err));
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(head + cloud() + page + '</body></html>');
  });
}).listen(port, () => console.log('Tree of Christmas on http://localhost:' + port));
