require("dotenv").config();

const path = require("node:path");
const express = require("express");
const cors = require("cors");
const pinoHttp = require("pino-http");
const { connectToDatabase } = require("./models/db");
const logger = require("./logger");
const giftRoutes = require("./routes/giftRoutes");
const searchRoutes = require("./routes/searchRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(pinoHttp({ logger }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.send("Inside the server");
});
app.use("/api/gifts", giftRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/auth", authRoutes);

app.use((error, req, res, next) => {
  logger.error({ err: error }, "Unhandled request error");
  if (res.headersSent) {
    return next(error);
  }
  return res.status(500).json({ error: "Internal server error" });
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 3060;
  connectToDatabase()
    .then(() => {
      app.listen(port, () => {
        logger.info(`GiftLink API listening on port ${port}`);
      });
    })
    .catch((error) => {
      logger.error({ err: error }, "Failed to connect to MongoDB");
      process.exitCode = 1;
    });
}

module.exports = app;
