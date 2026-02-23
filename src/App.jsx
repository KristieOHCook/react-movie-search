import { useState, useEffect } from "react";
import MovieDisplay from "./components/MovieDisplay";
import Form from "./components/Form";

export default function App() {

  const [movie, setMovie] = useState(null);

  const apiKey = "98e3fb1f";
  const getMovie = async (searchTerm) => {
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${apiKey}&t=${searchTerm}`
      );
      const data = await response.json();
      setMovie(data);
    } catch (e) {
      console.error("Something went wrong:", e);
    }
  };

  // useEffect runs ONCE when the app starts
  useEffect(() => {
    const starterMovies = ["Clueless", "The Matrix", "Interstellar"];
    const random = starterMovies[Math.floor(Math.random() * starterMovies.length)];
    getMovie(random);
  }, []);

 return (
    <div className="App" style={{ textAlign: "center", marginTop: "50px" }}>
      <Form moviesearch={getMovie} />
      <MovieDisplay movie={movie} />
    </div>
  );
}