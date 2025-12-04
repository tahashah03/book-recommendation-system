import { useState, type FC } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { fetchBooks } from "../services/bookService";
import { IconArrowLeft, IconStar, IconStarFilled, IconStarHalfFilled } from "@tabler/icons-react";
import { addReview } from "../store/reviewSlice";
import Button from "../components/Button";
import Rating from "../components/Rating";
import ReviewModal from "../components/ReviewModal";
import toast from "react-hot-toast";
import "../styles/BookDetail.scss";

const BookDetail: FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const review = useAppSelector((state) => (bookId ? state.reviews.reviews[bookId] : undefined));

  const {
    data: books = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["books"],
    queryFn: () => fetchBooks(),
    staleTime: 5 * 60 * 1000,
  });

  const book = books.find((b) => b.id === bookId);

  if (isLoading) {
    return (
      <div className="book-detail">
        <div className="book-detail__loading">Loading book details...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="book-detail">
        <Button
          onClick={() => navigate(-1)}
          className="book-detail__back"
          aria-label="Go back"
          title="Go back"
        >
          <IconArrowLeft size={20} />
          Back
        </Button>
        <div className="book-detail__error">
          Error loading book: {error instanceof Error ? error.message : "Unknown error"}
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="book-detail">
        <Button
          onClick={() => navigate(-1)}
          className="book-detail__back"
          aria-label="Go back"
          title="Go back"
        >
          <IconArrowLeft size={20} />
          Back
        </Button>
        <div className="book-detail__error">Book not found</div>
      </div>
    );
  }

  const toggleDescription = () => {
    setIsExpanded(!isExpanded);
  };

  const handleReviewSubmit = (reviewText: string) => {
    if (bookId) {
      dispatch(
        addReview({
          bookId,
          rating: review?.rating || 0,
          reviewText,
          timestamp: Date.now(),
        })
      );
    }
  };

  const handleAddToReadingList = () => {
    toast("Feature not implemented yet");
  };

  const description = book.description || "No description available.";
  const shouldTruncate = description.length > 300;
  const displayDescription =
    shouldTruncate && !isExpanded ? description.slice(0, 300) + "..." : description;

  return (
    <div className="book-detail">
      <Button onClick={() => navigate(-1)} className="book-detail__back-button">
        <IconArrowLeft size={20} />
        Back
      </Button>

      <div className="book-detail__container">
        <div className="book-detail__sidebar">
          <div className="book-detail__cover">
            <img
              src={book?.thumbnail || "/placeholder-book.svg"}
              alt={book.title}
              onError={(e) => {
                e.currentTarget.src = "/placeholder-book.svg";
              }}
            />
          </div>
          <div className="book-detail__actions">
            <Button
              onClick={handleAddToReadingList}
              className="btn btn--primary book-detail__button"
            >
              Add to Reading List
            </Button>
            <Button
              onClick={() => setIsReviewModalOpen(true)}
              className="btn btn--secondary book-detail__button book-detail__button--secondary"
            >
              {review?.reviewText ? "Edit Review" : "Write a Review"}
            </Button>
          </div>

          <div className="book-detail__user-rating">
            <Rating
              value={review?.rating || 0}
              onChange={(rating) => {
                if (bookId) {
                  dispatch(
                    addReview({
                      bookId,
                      rating,
                      reviewText: review?.reviewText || "",
                      timestamp: Date.now(),
                    })
                  );
                }
              }}
            />
            {review?.rating && (
              <span className="book-detail__rating-value">{review.rating} / 5</span>
            )}
            <span className="book-detail__user-rating-title">Rate this book</span>
          </div>
        </div>

        <div className="book-detail__main">
          <div className="book-detail__content">
            <h1 className="book-detail__title">{book.title}</h1>
            <p className="book-detail__author">{book.author}</p>

            <div
              className="book-detail__rating"
              role="img"
              aria-label={
                book.averageRating
                  ? `Average rating: ${book.averageRating} out of 5 stars`
                  : "No rating available"
              }
            >
              {book.averageRating ? (
                <>
                  <div className="book-detail__rating-stars" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => {
                      const diff = book.averageRating - i;
                      if (diff >= 1) {
                        return <IconStarFilled key={i} size={28} />;
                      } else if (diff >= 0.5) {
                        return <IconStarHalfFilled key={i} size={28} />;
                      } else {
                        return <IconStar key={i} size={28} />;
                      }
                    })}
                  </div>
                  <span aria-hidden="true">{book.averageRating} / 5</span>
                </>
              ) : (
                <span className="book-detail__no-rating">No Rating Found</span>
              )}
            </div>
            <div id="book-description" className="book-detail__description">
              {displayDescription}
              {shouldTruncate && (
                <Button
                  onClick={toggleDescription}
                  className="book-detail__read-more"
                  aria-expanded={isExpanded}
                  aria-controls="book-description"
                >
                  {isExpanded ? "Read Less" : "Read More"}
                </Button>
              )}
            </div>

            <div className="book-detail__meta">
              {book.categories && book.categories.length > 0 && (
                <div className="book-detail__meta-item">
                  <span className="book-detail__meta-label">Genres: </span>
                  <span className="book-detail__meta-value">{book.categories.join(", ")}</span>
                </div>
              )}
              {book.pageCount && (
                <div className="book-detail__meta-item">
                  <span className="book-detail__meta-label">Pages: </span>
                  <span className="book-detail__meta-value">{book.pageCount}</span>
                </div>
              )}
              {book.publishedDate && (
                <div className="book-detail__meta-item">
                  <span className="book-detail__meta-label">Published: </span>
                  <span className="book-detail__meta-value">{book.publishedDate}</span>
                </div>
              )}
              {book.language && (
                <div className="book-detail__meta-item">
                  <span className="book-detail__meta-label">Language: </span>
                  <span className="book-detail__meta-value">{book.language.toUpperCase()}</span>
                </div>
              )}
            </div>
          </div>
          {review?.reviewText && (
            <div className="book-detail__user-review">
              <h3 className="book-detail__user-review-title">Your Review</h3>
              <p className="book-detail__user-review-text">{review.reviewText}</p>
            </div>
          )}
        </div>
      </div>

      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onSubmit={handleReviewSubmit}
        currentReview={review?.reviewText || ""}
        bookTitle={book.title}
      />
    </div>
  );
};

export default BookDetail;
