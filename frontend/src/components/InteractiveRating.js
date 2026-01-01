import React, { useState } from 'react';

function InteractiveRating({ rating, setRating, size = "1.2em" }) {
  const [hoverRating, setHoverRating] = useState(0);

  const handleClick = (value) => {
    setRating(value);
  };

  const handleMouseEnter = (value) => {
    setHoverRating(value);
  };

  const handleMouseLeave = () => {
    setHoverRating(0);
  };

  const getStarClass = (starNumber) => {
    const currentRating = hoverRating || rating;
    if (currentRating >= starNumber) {
      return 'fas fa-star text-warning';
    } else if (currentRating >= starNumber - 0.5) {
      return 'fas fa-star-half-alt text-warning';
    } else {
      return 'far fa-star text-muted';
    }
  };

  return (
    <div className="interactive-rating" style={{ fontSize: size }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className="star-wrapper"
          style={{ 
            cursor: 'pointer', 
            marginRight: '2px',
            transition: 'transform 0.1s ease'
          }}
          onClick={() => handleClick(star)}
          onMouseEnter={() => handleMouseEnter(star)}
          onMouseLeave={handleMouseLeave}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.9)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <i className={getStarClass(star)} />
        </span>
      ))}
      <span className="ms-2 text-muted">
        {rating > 0 ? `${rating} star${rating !== 1 ? 's' : ''}` : 'Click to rate'}
      </span>
    </div>
  );
}

export default InteractiveRating;