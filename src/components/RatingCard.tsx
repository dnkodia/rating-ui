

import StarRating from "./StarRating";

type RatingCardProps = {
  rating: number;
  onRatingChange: (rating: number) => void;
  onSubmit: () => void;
};

export default function RatingCard({ rating, onRatingChange, onSubmit }: RatingCardProps) {
  const labels = ["", "Terrible", "Poor", "Okay", "Good", "Excellent"];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md text-center">
      <h1 className="text-3xl font-bold mb-2">Rate your experience</h1>

      <p className="text-gray-500 mb-6">
        How satisfied are you with our service?
      </p>

      <StarRating rating={rating} onRatingChange={onRatingChange} />

      <p className="mt-5 text-xl font-semibold text-blue-600">
        {rating > 0 ? labels[rating] : "Select a rating"}
      </p>

      <button
        onClick={onSubmit}
        disabled={rating === 0}
        className={`mt-6 w-full py-3 rounded-xl font-semibold transition ${
          rating === 0
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        Submit Rating
      </button>
    </div>
  );
}