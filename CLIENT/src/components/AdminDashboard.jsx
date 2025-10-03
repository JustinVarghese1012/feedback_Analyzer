import React, { useEffect, useState } from "react";
import API from "../api/axiosConfig";
import toast from "react-hot-toast";

export default function AdminDashboard() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [summary, setSummary] = useState({
    total: 0,
    positive: 0,
    negative: 0,
    neutral: 0,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const reviewsPerPage = 5;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get("/admin/feedbacks", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        });
        setFeedbacks(res.data.feedbacks);
        setSummary(res.data.summary);
      } catch (err) {
        toast.error(err.response?.data?.message || "Something went wrong");
      }
    };
    fetchData();
  }, []);

  const totalPages = Math.ceil(feedbacks.length / reviewsPerPage);
  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
  const currentReviews = feedbacks.slice(indexOfFirstReview, indexOfLastReview);

  const placeholders = Array.from({
    length: reviewsPerPage - currentReviews.length,
  });

  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-[calc(100vh-64px)] pt-20">
<<<<<<< HEAD
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">Admin Dashboard</h2>
=======
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
        Admin Dashboard
      </h2>
>>>>>>> e7f5060 (final commit)

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8">
        <div className="card bg-base-100 shadow p-3 sm:p-4 text-center">
          <div className="text-lg sm:text-xl font-bold">{summary.total}</div>
          <div className="text-xs sm:text-sm text-gray-500">
            Total Feedbacks
          </div>
        </div>
        <div className="card bg-green-100 shadow p-3 sm:p-4 text-center">
          <div className="text-lg sm:text-xl font-bold">{summary.positive}</div>
          <div className="text-xs sm:text-sm text-gray-500">Positive</div>
        </div>
        <div className="card bg-red-100 shadow p-3 sm:p-4 text-center">
          <div className="text-lg sm:text-xl font-bold">{summary.negative}</div>
          <div className="text-xs sm:text-sm text-gray-500">Negative</div>
        </div>
        <div className="card bg-yellow-100 shadow p-3 sm:p-4 text-center">
          <div className="text-lg sm:text-xl font-bold">{summary.neutral}</div>
          <div className="text-xs sm:text-sm text-gray-500">Neutral</div>
        </div>
      </div>

      {/* Desktop Table Header */}
      <div className="hidden md:grid grid-cols-5 bg-black/70 text-white p-3 rounded-t-lg font-semibold mb-2">
        <div>User</div>
        <div className="text-center">Rating</div>
        <div>Comment</div>
<<<<<<< HEAD
        
=======

>>>>>>> e7f5060 (final commit)
        <div className="text-center">Category</div>
        <div className="text-center">Sentiment</div>
      </div>

      {/* Feedback Cards */}
      <div className="flex flex-col gap-3 mb-6">
        {currentReviews.map((f) => (
          <div
            key={f._id}
            className="card bg-white shadow hover:shadow-lg transition p-4 rounded-lg"
          >
            {/* Mobile Layout */}
            <div className="block md:hidden space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-sm">
                    {f.userId?.userName || "Admin"}
                  </p>
                  <p className="text-xs text-gray-500">{f.rating} ⭐</p>
                </div>
                <div
                  className={`text-xs font-semibold ${
                    f.sentiment === "positive"
                      ? "text-green-600"
                      : f.sentiment === "negative"
                      ? "text-red-600"
                      : "text-amber-500"
                  }`}
                >
                  {f.sentiment}
                </div>
              </div>
<<<<<<< HEAD
              <div className="text-sm text-gray-700 break-words">{f.comment}</div>
              <div className="text-xs text-gray-500">Category: {f.category}</div>
=======
              <div className="text-sm text-gray-700 break-words">
                {f.comment}
              </div>
              <div className="text-xs text-gray-500">
                Category: {f.category}
              </div>
>>>>>>> e7f5060 (final commit)
            </div>

            {/* Desktop Layout */}
            <div className="hidden md:grid grid-cols-5 items-center">
              <div className="font-medium">{f.userId?.userName || "Admin"}</div>
              <div className="text-center">{f.rating} ⭐</div>
<<<<<<< HEAD
               
=======

>>>>>>> e7f5060 (final commit)
              <div className="text-gray-700 break-words">{f.comment}</div>
              <div className="text-center capitalize">{f.category}</div>
              <div
                className={`text-center font-semibold ${
                  f.sentiment === "positive"
                    ? "text-green-600"
                    : f.sentiment === "negative"
                    ? "text-red-600"
                    : "text-amber-500"
                }`}
              >
                {f.sentiment}
              </div>
             
            </div>
          </div>
        ))}

        {/* Placeholders for desktop only */}
        {placeholders.map((_, i) => (
          <div
            key={i}
            className="hidden md:block card bg-transparent shadow-none p-4"
          ></div>
        ))}

        {/* Pagination */}
        {totalPages > 0 && (
          <div className="flex justify-center mt-4">
            <div className="join">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  className={`join-item btn btn-sm sm:btn-md ${
                    currentPage === i + 1
                      ? "btn-active bg-black/90 text-white"
                      : "bg-black/70 text-white"
                  }`}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
