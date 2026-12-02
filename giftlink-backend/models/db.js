const { MongoClient } = require("mongodb");

let client;
let connectionPromise;

async function connectToDatabase() {
  if (!connectionPromise) {
    const mongoUrl = process.env.MONGO_URL;
    if (!mongoUrl) {
      throw new Error("MONGO_URL environment variable is required");
    }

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
