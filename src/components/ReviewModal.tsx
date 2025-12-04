import { useState, useEffect, useLayoutEffect, useRef, type FC } from "react";
import { IconX } from "@tabler/icons-react";
import Button from "./Button";
import "../styles/ReviewModal.scss";

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (reviewText: string) => void;
  currentReview: string;
  bookTitle: string;
}

const ReviewModal: FC<ReviewModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  currentReview,
  bookTitle,
}) => {
  const [reviewText, setReviewText] = useState(currentReview);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useLayoutEffect(() => {
    if (isOpen) {
      setReviewText(currentReview);
    }
  }, [isOpen, currentReview]);

  useEffect(() => {
    if (isOpen && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscKey);
    }

    return () => {
      document.removeEventListener("keydown", handleEscKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    onSubmit(reviewText);
    onClose();
  };

  return (
    <div className="review-modal-overlay" onClick={onClose}>
      <div
        className="review-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
      >
        <Button
          className="review-modal__close"
          onClick={onClose}
          aria-label="Close modal"
          title="Close modal"
        >
          <IconX size={24} />
        </Button>

        <h2 id="review-modal-title" className="review-modal__title">
          Review: {bookTitle}
        </h2>

        <textarea
          ref={textareaRef}
          id="review-textarea"
          className="review-modal__textarea"
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          placeholder="Share your thoughts about this book..."
          rows={8}
          aria-label="Review text"
        />

        <div className="review-modal__actions">
          <Button onClick={onClose} className="btn--secondary">
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="btn--primary">
            Submit Review
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;
