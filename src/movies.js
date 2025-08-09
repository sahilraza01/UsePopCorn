import { useState, useEffect } from "react";
const KEY = "a487a7e6";

export function useMovie(query) {
  const [movies, setMovies] = useState([]);
  const [isloading, setisloading] = useState(false);
  const [error, seterror] = useState("");
  useEffect(
    function () {
      if (!query) {
        setMovies([]);
        seterror("");
        return;
      }
      const controller = new AbortController();
      async function importMovies() {
        try {
          setisloading(true);
          seterror("");
          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${KEY}&s=${query}
    `,
            { signal: controller.signal }
          );
          if (!res.ok) throw new Error("You are about to die");
          const data = await res.json();
          if (data.Response === "False") throw new Error("Movie Not Found");
          setMovies(data.Search);
          seterror("");
        } catch (err) {
          seterror(err.message);
          if (err.name !== "AbortError") {
            seterror(err.message);
          }
        } finally {
          setisloading(false);
        }
      }
      importMovies();
      return function () {
        controller.abort();
      };
    },
    [query]
  );
  return { movies, isloading, error };
}
