const express = require("express");
const { connectToDatabase } = require("../models/db");
const logger = require("../logger");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const db = await connectToDatabase();
    const gifts = await db.collection("gifts").find({}).toArray();
    res.json(gifts);
  } catch (error) {
    logger.error({ err: error }, "Failed to fetch gifts");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const db = await connectToDatabase();
    const gift = await db.collection("gifts").findOne({ id: req.params.id });
    if (!gift) {
      return res.status(404).json({ error: "Gift not found" });
    }
    return res.json(gift);
  } catch (error) {
    logger.error({ err: error }, "Failed to fetch gift");
    return res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
