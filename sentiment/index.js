const natural = require("natural");
const express = require("express");

const app = express();
const analyzer = new natural.SentimentAnalyzer("English", natural.PorterStemmer, "afinn");
const tokenizer = new natural.WordTokenizer();

app.use(express.json());

app.post("/sentiment", (req, res) => {
  const { sentence } = req.body || {};
  if (typeof sentence !== "string" || !sentence.trim()) {
    return res.status(400).json({ error: "sentence is required" });
  }

  const sentimentScore = analyzer.getSentiment(tokenizer.tokenize(sentence));
  const sentiment = sentimentScore > 0
    ? "positive"
    : sentimentScore < 0
      ? "negative"
      : "neutral";

  return res.json({ sentimentScore, sentiment });
});

if (require.main === module) {
  app.listen(3070, () => {
    console.log("GiftLink sentiment service listening on port 3070");
  });
}

module.exports = app;
