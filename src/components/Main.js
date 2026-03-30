import React from "react";
import Addmovie from "./Addmovie";

function Main({ movies, setMovies }) {
  return (
    <div className="hero-container">
      <div className="hero-section">
        <div className="hero-badge">
          <span className="badge-n">N</span>
          <span>Series</span>
        </div>
        <h1 className="hero-title">Stranger Things</h1>
        <div className="hero-buttons">
          <button className="btn-play">▶ Play</button>
          <Addmovie movies={movies} setMovies={setMovies} />
        </div>
        <p className="hero-description">
          <span>When a young boy vanishes, a small town uncovers a</span>
          <span>mystery involving secret experiments, terrifying</span>
          <span>supernatural forces and one strange little girl.</span>
        </p>
      </div>
    </div>
  );
}
export default Main;
