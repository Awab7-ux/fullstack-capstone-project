const { MongoClient } = require("mongodb");
const logger = require("../logger");

let client;
let connectionPromise;

async function connectToDatabase() {
  if (!connectionPromise) {
    const configuredUrl = process.env.MONGO_URL;
    const trimmedUrl = typeof configuredUrl === "string" ? configuredUrl.trim() : "";
    const mongoUrl =
      trimmedUrl.length >= 2 &&
      ((trimmedUrl.startsWith('"') && trimmedUrl.endsWith('"')) ||
        (trimmedUrl.startsWith("'") && trimmedUrl.endsWith("'")))
        ? trimmedUrl.slice(1, -1).trim()
        : trimmedUrl;

    if (!mongoUrl.startsWith("mongodb://") && !mongoUrl.startsWith("mongodb+srv://")) {
      logger.error("MONGO_URL is missing or invalid. Set it in giftlink-backend/.env");
      process.exit(1);
    }

    process.env.MONGO_URL = mongoUrl;
    client = new MongoClient(mongoUrl);
    connectionPromise = client.connect().catch((error) => {
      connectionPromise = undefined;
      client = undefined;
      throw error;
    });
  }

  await connectionPromise;
  return client.db("giftdb");
}

module.exports = { connectToDatabase };
