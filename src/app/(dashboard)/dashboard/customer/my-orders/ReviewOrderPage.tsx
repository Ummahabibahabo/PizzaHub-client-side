
"use client";

import { useState } from "react";
import { Star, X, Send } from "lucide-react";
import { addReviews } from "@/lib/actions/reviews";
import { Order } from "@/app/type.ts";
import { toast } from "react-toastify";

const ReviewOrderPage = ({ order }: {order:Order}) => {
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit =async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const reviewsData = await addReviews({
      orderId: order._id,
    itemId: order.itemId,
    rating: rating,
    comment: comment,
    });
    if (reviewsData) {
      toast.success(`${order.itemName} review submitted successfully!`);
    }
    else { 
      toast.error(`Failed to submit review for ${order.itemName}`)
    }
    console.log("review message", reviewsData)
    
    console.log("Rating:", rating);
    console.log("Comment:", comment);

    setShowForm(false);
    setComment("");
    setRating(5);
    
  };

  return (
    <div className="w-full">

      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#A83B3B] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#8f3030]"
        >
          <Star size={15} />
          Write a Review
        </button>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-[#eeeae6] bg-[#faf7f2] p-4 dark:border-[#49413b] dark:bg-[#302923]"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#292524] dark:text-white">
              Share Your Experience
            </h3>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-[#99918b] hover:text-red-500"
            >
              <X size={18} />
            </button>
          </div>

          <p className="mb-2 text-xs font-semibold text-[#77716b] dark:text-[#d0c4ba]">
            Rate this Pizza
          </p>

          <div className="mb-4 flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
              >
                <Star
                  size={28}
                  className={
                    star <= rating
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-400"
                  }
                />
              </button>
            ))}
          </div>

          <p className="mb-2 text-xs font-semibold text-[#77716b] dark:text-[#d0c4ba]">
            Your Review
          </p>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Tell us about your pizza experience..."
            rows={4}
            required
            className="w-full resize-none rounded-lg border border-[#e8e5e1] bg-white p-3 text-sm text-[#292524] outline-none focus:border-[#A83B3B] dark:border-[#49413b] dark:bg-[#211c19] dark:text-white"
          />

          <button
            type="submit"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#A83B3B] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#8f3030]"
          >
            <Send size={14} />
            Submit Review
          </button>
        </form>
      )}
    </div>
  );
};

export default ReviewOrderPage;
