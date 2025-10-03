import Feedback from "../model/feedbackModel.js";

export const getFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().populate(
      "userId",
      "userName email"
    );
    const summary = {
      total: feedbacks.length,
      positive: feedbacks.filter((f) => f.sentiment === "positive").length,
      negative: feedbacks.filter((f) => f.sentiment === "negative").length,
      neutral: feedbacks.filter((f) => f.sentiment === "neutral").length,
    };
    res.json({ feedbacks, summary });
  } catch (error) {
    console.log("Error in Admincontroller", error);
    res.status(500).json({ message: "Server error!" });
  }
};
