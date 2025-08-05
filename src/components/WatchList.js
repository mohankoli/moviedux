import React from "react";
import "../styles.css";
import MovieCard from "./MovieCard";

const WatchList = ({ movies, watchList, toggleWatchlist }) => {
  return (
    <div>
      <h1 className="title">Your watchList</h1>
      <div className="watchlist">
        {watchList.map((id) => {
          const movie = movies.find((movie) => movie.id === id);
          return (
            <MovieCard
              key={id}
              movie={movie}
              toggleWatchlist={toggleWatchlist}
              isWatchlisted={true}
            />
          );
        })}
      </div>
    </div>
  );
};

export default WatchList;