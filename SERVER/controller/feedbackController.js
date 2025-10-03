import Feedback from "../model/feedbackModel.js";
import { getSentiment } from "../sentiment/sentimentLookup.js";

export const feedbackSubmit = async (req, res) => {
  const { userId, rating, comment, category } = req.body;
  if (!userId || !rating || !comment || !category) {
    return res.status(400).json({ message: "fields cannot be empty" });
  }

  try {
    const sentiment = getSentiment(comment);
    await Feedback.create({
      userId,
      rating,
      comment,
      category,
      sentiment,
    });
    res.json({ message: "Feedback saved", sentiment });
  } catch (error) {
    console.log("Feedback Error!", error);
    res.status(500).json({ message: "Server error!" });
  }
};
