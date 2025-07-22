import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(null);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating || !feedback.trim()) {
      toast.error("Please provide a rating and feedback.");
      return;
    }

    try {
      const response = await fetch("https://mirali-jivani.onrender.com/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ rating, message: feedback }),
      });

      if (response.ok) {
        toast.success("Thank you for your feedback!");
        setFeedback("");
        setRating(0);
      } else {
        toast.error("Failed to submit feedback. Please try again.");
      }
    } catch (error) {
      toast.error("Error submitting feedback. Please try again.");
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-6 pb-20 text-gray-800 space-y-10">
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover />
      <div className="bg-gradient-to-br from-emerald-100 via-white to-green-50 border rounded-xl p-12 shadow-md transition-all duration-300">
        <h1 className="text-3xl text-center font-light mb-6 text-gray-900">
          Drop Your Feedback
        </h1>
        {/* Star Rating */}
        <div className="flex justify-center mb-6">
          {[...Array(5)].map((_, index) => {
            const value = index + 1;
            return (
              <label key={index}>
                <input type="radio"  name="rating"  value={value}  onClick={() => setRating(value)}  className="hidden"/>
                <FaStar
                  className="cursor-pointer text-3xl transition-colors duration-200"
                  color={value <= (hovered || rating) ? "#facc15" : "#e5e7eb"}
                  onMouseEnter={() => setHovered(value)}
                  onMouseLeave={() => setHovered(null)}
                />
              </label>
            );
          })}
        </div>
        {/* Feedback Form */}
        <form onSubmit={handleSubmit}>
          <textarea
            placeholder="Write your thoughts here..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            className="w-full p-6 rounded-xl border bg-white text-black shadow-md resize-none text-base focus:outline-none"
          />
          <button
            type="submit"
            className="w-64 mx-auto block mt-6 px-5 py-2 text-lg font-medium border text-gray-800 rounded-full hover:bg-gradient-to-r from-emerald-100 via-green-100 to-gray-100 transition-all duration-300"
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;