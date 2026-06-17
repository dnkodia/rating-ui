

type StarRatingProps = {
  rating: number;
  onRatingChange: (rating: number) => void;
};

export default function StarRating({ rating, onRatingChange }: StarRatingProps) {
  const stars = Array.from({ length: 5 }, (_, index) => index + 1);

  return (
    <div className="flex gap-3 justify-center">
      {stars.map((star) => (
        <button
          key={star}
          onClick={() => onRatingChange(star)}
          className={`text-4xl transition hover:scale-125 ${
            star <= rating ? "opacity-100" : "opacity-30"
          }`}
        >
          ⭐
        </button>
      ))}
    </div>
  );
}