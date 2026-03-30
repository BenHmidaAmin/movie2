import React from "react";
import ReactStars from 'react-stars'

function MovieCard({ el }) {
  console.log(el.rating);
  return (
    <div>
      <div className="movie-card">
        <img src={el.posterUrl} alt={el.name} className="movie-poster" />
        <div className="poster-overlay"></div>
        <div className="movie-info">
          <h2 className="movie-title">{el.name}</h2>
          <p className="movie-description">{el.description}</p>
          <div className="poster-footer"></div>
          <span className="movie-rating">
            <ReactStars
              count={5}
              size={24}
              color2={'#ffd700'}
              edit={false}
              value={el.rating}
            />
          </span>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
