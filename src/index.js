import React, { useState } from "react";
import ReactDOM from "react-dom/client";
// import Starrating from "./starrating";
import { getMouseEventOptions } from "@testing-library/user-event/dist/utils";
import "./index.css";
import App from "./App";
// ;
// function Test() {
//   const [movie, setmovies] = useState(0);
//   return (
//     <div>
//       <Starrating color="blue" Maxrating={20} onSetRating={setmovies} />
//       <p>This movies was Rated {movie} stars</p>
//     </div>
//   );
// }

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />

    {/* <Starrating
      Maxrating={5}
      Message={["Terrible", "Bad", "Ok", "Good", "Amazing"]}
      DefaultRating={1}
    /> */}
    {/* <Starrating Maxrating={5} size={24} color="red" DefaultRating={2} /> */}
    {/* <Test /> */}
  </React.StrictMode>
);
