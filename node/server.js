// node/server.js — tiny static server that stitches the html/css/js folders together.
// ES modules (import/export) only work over http(s), not file://, so this server exists
// purely to serve /html, /css and /js as siblings with correct relative paths.

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, ".."); // project root, one level up from /node

// Serve /css and /js at their own paths so index.html's absolute links
// ("/css/styles.css", "/js/app.js") resolve correctly.
app.use("/css", express.static(path.join(ROOT, "css")));
app.use("/js", express.static(path.join(ROOT, "js")));
app.use("/html", express.static(path.join(ROOT, "html")));

// Serve the app at the site root.
app.get("/", (req, res) => {
  res.sendFile(path.join(ROOT, "html", "index.html"));
});

app.listen(PORT, () => {
  console.log(`MyRoomie running at http://localhost:${PORT}`);
});
