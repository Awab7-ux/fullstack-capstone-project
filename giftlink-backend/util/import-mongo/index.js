require("dotenv").config();

const fs = require("node:fs/promises");
const path = require("node:path");
const natural = require("natural");
const { connectToDatabase } = require("../../models/db");
const logger = require("../../logger");
const tokenizer = new natural.WordTokenizer();

async function importGifts() {
  const giftsPath = path.join(__dirname, "gifts.json");
  const gifts = JSON.parse(await fs.readFile(giftsPath, "utf8"));
  const db = await connectToDatabase();
  const collection = db.collection("gifts");
  const existingCount = await collection.countDocuments();

  if (existingCount === 0) {
    for (const gift of gifts) {
      logger.info({ id: gift.id, tokens: tokenizer.tokenize(gift.name) }, "Gift name tokens");
    }
    const result = await collection.insertMany(gifts);
    logger.info(`Inserted ${result.insertedCount} documents`);
    return result.insertedCount;
  }

  logger.info("Gift collection is not empty; no documents inserted");
  return 0;
}

if (require.main === module) {
  importGifts().catch((error) => {
    logger.error({ err: error }, "Failed to import gifts");
    process.exitCode = 1;
  });
}

module.exports = { importGifts };
