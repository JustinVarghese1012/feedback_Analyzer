import fs from "fs";
import path from "path";
import csv from "csv-parser";
import Sentiment from "sentiment";

const sentimentLib = new Sentiment();
let feedback = [];

// Absolute path to CSV
const csvPath = path.join(process.cwd(), "EmotionDetection.csv");

// Only try to read the file if it exists
if (fs.existsSync(csvPath)) {
  const stream = fs.createReadStream(csvPath);
  stream
    .pipe(csv())
    .on("data", (row) => {
      feedback.push({ comment: row.comment, sentiment: row.sentiment });
    })
    .on("end", () => {
      console.log("CSV loaded for sentiment lookup");
    })
    .on("error", (err) => {
      console.error("Error reading CSV:", err);
    });
} else {
  console.warn(
    `Warning: CSV file not found at ${csvPath}. Sentiment lookup will use Sentiment library only.`
  );
}

export const getSentiment = (userComment) => {
  const match = feedback.find(
    (f) => f.comment.toLowerCase() === userComment.toLowerCase()
  );
  if (match) return match.sentiment;

  const result = sentimentLib.analyze(userComment);
  if (result.score > 0) return "positive";
  if (result.score < 0) return "negative";
  return "neutral";
};
