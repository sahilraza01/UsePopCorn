import { useEffect, useRef, useState } from "react";
import Starrating from "./starrating";
import { useMovie } from "./movies";
import { useLocalstorage } from "./localstorage";

const tempMovieData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0133093",
    Title: "The Matrix",
    Year: "1999",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  },
  {
    imdbID: "tt6751668",
    Title: "Parasite",
    Year: "2019",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg",
  },
];

const tempWatchedData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    imdbID: "tt0088763",
    Title: "Back to the Future",
    Year: "1985",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];
const KEY = "a487a7e6";

const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);
export default function App() {
  const [query, setQuery] = useState("Batman");
  const [selectedid, setselectedid] = useState(null);

  const { movies, isloading, error } = useMovie(query);
  const [watched, setWatched] = useLocalstorage();
  function handleselectedid(id) {
    setselectedid((selectedid) => (id === selectedid ? null : id));
  }
  function handlereset() {
    setselectedid("");
  }
  function handleaddwatch(movie) {
    setWatched((watched) => [...watched, movie]);
  }
  function handledelwatchemovies(id) {
    setWatched((watched) => watched.filter((movies) => movies.imdbID !== id));
  }

  return (
    <>
      <Nav>
        <Input query={query} setQuery={setQuery} />
        <Numresult movies={movies} />
      </Nav>
      {/* {isloading ? <Loader /> : <MovieBox movies={movies} />}  */}
      <Main>
        <Box>
          {isloading && <Loader />}
          {!isloading && !error && (
            <MovieBox movies={movies} onhandleid={handleselectedid} />
          )}
          {error && <Error message={error} />}
        </Box>
        <Box>
          {selectedid ? (
            <Moviedetails
              selectedid={selectedid}
              onhandlereset={handlereset}
              handleaddwatch={handleaddwatch}
              watched={watched}
            />
          ) : (
            <>
              <WatchedSummary watched={watched} />
              <Watchedmovielist
                watched={watched}
                onhandledel={handledelwatchemovies}
              />
            </>
          )}
        </Box>
      </Main>
    </>
  );
}
function Loader() {
  return <p className="loader">Loading....</p>;
}
function Error({ message }) {
  return (
    <p className="error">
      <span>❌</span>
      {message}
    </p>
  );
}
function Nav({ children }) {
  return (
    <nav className="nav-bar">
      <Logo />
      {children}
    </nav>
  );
}
function Logo() {
  return (
    <div className="logo">
      <span role="img">🍿</span>
      <h1>usePopcorn</h1>
    </div>
  );
}

function Input({ query, setQuery }) {
  const elment = useRef(null);
  useEffect(function () {
    function callback(e) {
      if (document.activeElement === elment.current) return;
      if (e.code === "Enter") {
        elment.current.focus();
        setQuery("");
      }
    }
    document.addEventListener("keydown", callback);
    return () => document.addEventListener("keydown", callback);
  }, []);
  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      ref={elment}
    />
  );
}
function Numresult({ movies }) {
  return (
    <p className="num-results">
      Found <strong>{movies.length}</strong> results
    </p>
  );
}
function Main({ children }) {
  return <main className="main">{children}</main>;
}
function Box({ children }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="box">
      <button className="btn-toggle" onClick={() => setIsOpen((open) => !open)}>
        {isOpen ? "–" : "+"}
      </button>
      {isOpen && children}
    </div>
  );
}
function MovieBox({ movies, onhandleid }) {
  return (
    <ul className="list list-movies">
      {movies?.map((movie) => (
        <Movie movie={movie} key={movie.imdbID} onhandleid={onhandleid} />
      ))}
    </ul>
  );
}
function Movie({ movie, onhandleid }) {
  return (
    <li onClick={() => onhandleid(movie.imdbID)}>
      <img src={movie.Poster} alt={`${movie.Title} poster`} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>🗓</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
}
function Moviedetails({ selectedid, onhandlereset, handleaddwatch, watched }) {
  const [movie, setmovie] = useState({});
  const [isloading, setisloading] = useState(false);
  const [rating, setrating] = useState("");
  const iswatching = watched
    .map((movies) => movies.imdbID)
    .includes(selectedid);
  const watchingrating = watched.find(
    (movies) => movies.imdbID === selectedid
  )?.userRating;

  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: Plot,
    Released: released,
    Actors: actors,
    Director: directed,
    Genre: genre,
  } = movie;
  // console.log(title, year);
  useEffect(
    function () {
      async function showdetail() {
        setisloading(true);
        const res =
          await fetch(`http://www.omdbapi.com/?apikey=${KEY}&i=${selectedid}
`);
        const data = await res.json();
        setmovie(data);
        setisloading(false);
      }
      showdetail();
    },
    [selectedid]
  );
  function handleadd() {
    const newmovie = {
      imdbID: selectedid,
      title,
      year,
      poster,
      imdbRating: Number(imdbRating),
      runtime: Number(runtime.split("").at(0)),
      userRating: rating,
    };
    handleaddwatch(newmovie);
  }
  useEffect(
    function () {
      if (!title) return;
      document.title = `Movie | ${title}`;
      return function () {
        document.title = "Usepopcorn";
      };
    },
    [title]
  );
  return (
    <div className="details">
      {isloading ? (
        <Loader />
      ) : (
        <>
          <header>
            <button className="btn-back" onClick={onhandlereset}>
              &larr;
            </button>
            <img src={poster} alt={`Poster of  ${movie} Movie`} />
            <div className="details-overview">
              <h2>{title}</h2>
              <p>{released}</p>
              <p>{genre}</p>
              <p>{runtime}</p>
              <p>{year}</p>
              <p>
                <span>⭐</span>
                {imdbRating} imdbRating
              </p>
            </div>
          </header>

          <section>
            <div className="rating">
              {iswatching ? (
                <p>You rated this Movie with {watchingrating} stars ⭐</p>
              ) : (
                <>
                  <Starrating
                    Maxrating={10}
                    size={20}
                    onSetRating={setrating}
                  />
                  {rating > 0 && (
                    <button className="btn-add" onClick={handleadd}>
                      Add to lis ➕
                    </button>
                  )}
                </>
              )}
            </div>

            <p>
              <em>{Plot}</em>
              <p>Starring {actors}</p>
              <p>Directed by {directed}</p>
            </p>
          </section>
        </>
      )}
    </div>
  );
}
// function Watchedbox() {
//   const [watched, setWatched] = useState(tempWatchedData);
//   const [isOpen2, setIsOpen2] = useState(true);

//   return (
//     <div className="box">
//       <button
//         className="btn-toggle"
//         onClick={() => setIsOpen2((open) => !open)}
//       >
//         {isOpen2 ? "–" : "+"}
//       </button>
//       {isOpen2 && (
//         <>
//           <WatchedSummary watched={watched} />
//           <Watchedmovielist watched={watched} />
//         </>
//       )}
//     </div>
//   );
// }
function WatchedSummary({ watched }) {
  const avgImdbRating = average(watched.map((movie) => movie.imdbRating));
  const avgUserRating = average(watched.map((movie) => movie.userRating));
  const avgRuntime = average(watched.map((movie) => movie.runtime));
  return (
    <div className="summary">
      <h2>Movies you watched</h2>
      <div>
        <p>
          <span>#️⃣</span>
          <span>{watched.length} movies</span>
        </p>
        <p>
          <span>⭐️</span>
          <span>{avgImdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{avgUserRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{avgRuntime} min</span>
        </p>
      </div>
    </div>
  );
}
function Watchedmovielist({ watched, onhandledel }) {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <Watchedmovie
          movie={movie}
          key={movie.imdbID}
          onhandledel={onhandledel}
        />
      ))}
    </ul>
  );
}
function Watchedmovie({ movie, onhandledel }) {
  return (
    <li>
      <img src={movie.poster} alt={`${movie.title} poster`} />
      <h3>{movie.title}</h3>
      <div>
        <p>
          <span>⭐️</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.userRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{movie.runtime} min</span>
        </p>
        <button
          className="btn-delete"
          onClick={() => onhandledel(movie.imdbID)}
        >
          X
        </button>
      </div>
    </li>
  );
}
