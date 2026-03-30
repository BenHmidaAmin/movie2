import React, { useRef } from "react";
import MovieCard from "./MovieCard";
import ReactStars from 'react-stars'

function Movielist({ movies , text , setrate , rate}) {
  const carouselRef = useRef(null);

  const scroll = (direction) => {
    carouselRef.current.scrollBy({
      left: direction === "right" ? 340 : -340,
      behavior: "smooth",
    });
  };

  return (
    <div>
      <div className="list-header">
         <h1 className="list-title">Our Movies</h1>
         <span className="list-stars"><ReactStars
              count={5}
              size={24}
              color2={'#ffd700'}
              onChange={(newRating)=>setrate(newRating)}/>
        </span>
      </div>
      <div style={{ position: "relative", overflow: "hidden" }}>
        <button className="carousel-btn left" onClick={() => scroll("left")}>
          ‹
        </button>

        <div className="movies-list" ref={carouselRef}>
          {movies.filter((el) =>el.name.toLowerCase().includes(text.toLowerCase()) && el.rating >= rate).reverse().map((el) => (<MovieCard el={el} key={el.id} /> ))}
        </div>

        <button className="carousel-btn right" onClick={() => scroll("right")}>
          ›
        </button>
      </div>
    </div>
  );
}

export default Movielist;
