import React from "react";
import Navbar from "./components/Navbar";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home2 from "./pages/Home2";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import SeatLayout from "./pages/SeatLayout";
import MyBookings from "./pages/MyBookings";
import Favorite from "./pages/Favorite";
import Footer2 from "./components/Footer2";
import { Toaster } from "react-hot-toast";
import Dashboard from "./pages/admin/Dashboard";
import AddShow from "./pages/admin/AddShow";
import Layout from "./pages/admin/Layout";
import ListBookings from "./pages/admin/ListBookings";
import ListShows2 from "./pages/admin/ListShows2";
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
          <Footer2 />
        </div>
      ),
    },
    {
      path: "/movies/:id",
      element: (
        <div>
          <Navbar />
          <MovieDetails />
          <Footer2 />
        </div>
      ),
    },

    {
      path: "/movies/:id/:date",
      element: (
        <div>
          <Navbar />
          <SeatLayout />
          <Footer2 />
        </div>
      ),
    },
    {
      path: "/my-bookings",
      element: (
        <div>
          <Navbar />
          <MyBookings />
          <Footer2 />
        </div>
      ),
    },
    {
      path: "/favorite",
      element: (
        <div>
          <Navbar />
          <Favorite />
          <Footer2 />
        </div>
      ),
    },
    {
      path: "/admin/*",
      element: (
        <div>
          <Layout />
        </div>
      ),
      children: [
        {
          index: true,
          element: (
            <div>
              <Dashboard />
            </div>
          ),
        },
        {
          path: "add-shows",
          element: (
            <div>
              <AddShow />
            </div>
          ),
        },
        {
          path: "list-shows",
          element: (
            <div>
              <ListShows2 />
            </div>
          ),
        },
        {
          path: "list-bookings",
          element: (
            <div>
              <ListBookings />
            </div>
          ),
        },
      ],
    },
  ]);

  return (
    <>
      <Toaster />
      <RouterProvider router={router} />
    </>
  );
};

export default App;
