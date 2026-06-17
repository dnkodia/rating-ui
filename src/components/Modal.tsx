
type ModalProps = {
    isOpen: boolean;
    rating: number;
    onClose: () => void;
};

export default function Modal({ isOpen, rating, onClose }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-sm w-full text-center">
        <h2 className="text-2xl font-bold mb-3">Thank you!</h2>

        <p className="text-gray-600 mb-6">
          You submitted a rating of {rating} out of 5.
        </p>

        <button
          onClick={onClose}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}