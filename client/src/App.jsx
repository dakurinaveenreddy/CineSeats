import React from "react";
import Navbar from "./components/Navbar";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home2 from "./pages/Home2";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import SeatLayout from "./pages/SeatLayout";
import MyBookings from "./pages/MyBookings";
import Favorite from "./pages/Favorite";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <div>
          <Navbar />
          <Home2 />
        </div>
      ),
    },
    {
      path: "/movies",
      element: (
        <div>
          <Navbar />
          <Movies />
        </div>
      ),
    },
    {
      path: "/movies/:id",
      element: (
        <div>
          <MovieDetails />
        </div>
      ),
    },

    {
      path: "/movies/:id/:date",
      element: (
        <div>
          <SeatLayout />
        </div>
      ),
    },
    {
      path: "/my-bookings",
      element: (
        <div>
          <Navbar />
          <MyBookings />
        </div>
      ),
    },
    {
      path: "/favorite",
      element: (
        <div>
          <Navbar />
          <Favorite />
        </div>
      ),
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export default App;
