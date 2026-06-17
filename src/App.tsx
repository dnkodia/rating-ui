import { useState } from "react";
import RatingCard from "./components/RatingCard";
import Modal from "./components/Modal";

export default function App() {
  const [rating, setRating] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleSubmit() {
    if (rating === 0) return;
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
    setRating(0);
  }

  return (
    <main className="min-h-screen bg-blue-500 flex items-center justify-center p-4">
      <RatingCard
        rating={rating}
        onRatingChange={setRating}
        onSubmit={handleSubmit}
      />

      <Modal
        isOpen={isModalOpen}
        rating={rating}
        onClose={handleCloseModal}
      />
    </main>
  );
}