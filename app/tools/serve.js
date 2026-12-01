// Static file server for the ReviewApp preview.
// Usage (from the repo root): node app/tools/serve.js   (serves the repo root on 127.0.0.1:8734)
var http = require("http"), fs = require("fs"), path = require("path");
var root = path.resolve(__dirname, "..", "..");
var port = 8734;
var mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".json": "application/json", ".md": "text/markdown" };
http.createServer(function (req, res) {
  var p = decodeURIComponent((req.url || "/").split("?")[0]);
  if (p === "/") p = "/ReviewApp.html";
  var f = path.join(root, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end("404"); return; }
  res.writeHead(200, { "Content-Type": mime[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
}).listen(port, "127.0.0.1", function () { console.log("ReviewApp preview listening on http://127.0.0.1:" + port); });