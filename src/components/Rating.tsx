import { useState, type FC } from "react";
import { IconStar, IconStarFilled } from "@tabler/icons-react";
import Button from "./Button";
import "../styles/Rating.scss";

interface RatingProps {
  value: number;
  onChange: (rating: number) => void;
}

const Rating: FC<RatingProps> = ({ value, onChange }) => {
  const [hoveredRating, setHoveredRating] = useState<number>(0);

  const displayedRating = hoveredRating || value;

  return (
    <div className="rating" role="group" aria-label="Rate this book">
      {[1, 2, 3, 4, 5].map((starNumber) => {
        const isStarFilled = starNumber <= displayedRating;

        return (
          <Button
            key={starNumber}
            type="button"
            className="rating__star"
            onClick={() => onChange(starNumber)}
            onMouseEnter={() => setHoveredRating(starNumber)}
            onMouseLeave={() => setHoveredRating(0)}
            aria-label={`Rate ${starNumber} out of 5 stars`}
            title={`Rate ${starNumber} out of 5 stars`}
          >
            {isStarFilled ? <IconStarFilled size={28} /> : <IconStar size={28} />}
          </Button>
        );
      })}
    </div>
  );
};

export default Rating;
