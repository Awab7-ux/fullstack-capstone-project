const express = require("express");
const { connectToDatabase } = require("../models/db");
const logger = require("../logger");

const router = express.Router();

router.get("/", async (req, res) => {
  const query = {};
  const { name, category, condition, age_years: ageYears } = req.query;

  if (typeof name === "string" && name.trim()) {
    query.name = { $regex: name.trim(), $options: "i" };
  }
  if (typeof category === "string" && category.trim()) {
    query.category = category.trim();
  }
  if (typeof condition === "string" && condition.trim()) {
    query.condition = condition.trim();
  }
  if (typeof ageYears === "string" && ageYears.trim()) {
    const maximumAge = Number(ageYears);
    if (!Number.isFinite(maximumAge) || maximumAge < 0) {
      return res.status(400).json({ error: "age_years must be a non-negative number" });
    }
    query.age_years = { $lte: maximumAge };
  }

  try {
    const db = await connectToDatabase();
    const gifts = await db.collection("gifts").find(query).toArray();
    return res.json(gifts);
  } catch (error) {
    logger.error({ err: error }, "Failed to search gifts");
    return res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
