const userRoutes = require("./routes/userRoutes");
require("dotenv").config();
const express = require("express");
const path = require("path");
const connectDB = require("./config/db");

const app = express();
const PORT = parseInt(process.env.PORT, 10) || 3000;
const ROOT = path.join(__dirname, ".."); // project root, one level up from /node

app.use(express.json());
app.use("/users", userRoutes);

// Serve /css and /js at their own paths so index.html's absolute links
// ("/css/styles.css", "/js/app.js") resolve correctly.
app.use("/css", express.static(path.join(ROOT, "css")));
app.use("/js", express.static(path.join(ROOT, "js")));
app.use("/html", express.static(path.join(ROOT, "html")));

// Serve the app at the site root.
app.get("/", (req, res) => {
  res.sendFile(path.join(ROOT, "html", "index.html"));
});

const startServer = (port) => {
  return new Promise((resolve, reject) => {
    const server = app.listen(port)
      .on("listening", () => {
        console.log(`MyRoomie running at http://localhost:${port}`);
        resolve(server);
      })
      .on("error", (err) => {
        reject(err);
      });
  });
};

const attemptStart = async (port, maxAttempts = 5) => {
  let currentPort = port;

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    try {
      await startServer(currentPort);
      return;
    } catch (err) {
      if (err.code === "EADDRINUSE") {
        console.warn(`Port ${currentPort} in use, trying ${currentPort + 1}...`);
        currentPort += 1;
        continue;
      }
      throw err;
    }
  }
  throw new Error(`Unable to bind to a free port after ${maxAttempts} attempts starting at ${port}`);
};

connectDB()
  .then(() => attemptStart(PORT))
  .catch((err) => {
    console.error("Startup failed:", err.message || err);
    process.exit(1);
  });
