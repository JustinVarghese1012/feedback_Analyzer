import React, { useState } from "react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import API from "../api/axiosConfig";

export default function FeedbackForm() {
  const [form, setForm] = useState({ rating: 0, comment: "", category: "" });
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.rating || !form.comment || !form.category) {
      return toast.error("Please fill all fields");
    }

    setLoading(true);
    try {
      await API.post(
        "/feedback",
        { ...form, userId: user.id },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );
      toast.success("Feedback submitted!");
      setForm({ rating: 0, comment: "" });
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col bg-gray-100 min-h-[calc(100vh-64px)] justify-start px-4 pt-30">
      <div className="card w-full max-w-lg shadow-2xl bg-base-100 p-6 mx-auto">
        <h2 className="text-2xl font-bold text-center mb-4">Submit Feedback</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          {/* category */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Category</span>
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="select select-bordered w-full"
              required
            >
              <option value="">Select Category</option>
              <option value="ui">UI/UX</option>
              <option value="performance">Performance</option>
              <option value="features">Features</option>
              <option value="support">Support</option>
            </select>
          </div>

          {/* Star Rating */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Rating</span>
            </label>
            <div className="rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <input
                  key={star}
                  type="radio"
                  name="rating"
                  className="mask mask-star-2 bg-amber-500"
                  value={star}
                  checked={form.rating === star}
                  onChange={() => setForm({ ...form, rating: star })}
                />
              ))}
            </div>
          </div>

          {/* Comment */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Comment</span>
            </label>
            <textarea
              name="comment"
              placeholder="Enter your comment"
              value={form.comment}
              onChange={handleChange}
              className="textarea textarea-bordered w-full"
              required
            />
          </div>

          {/* Submit */}
          <div className="form-control mt-4">
            <button
              type="submit"
              className="btn bg-black/90 text-white w-full hover:bg-black/80"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
