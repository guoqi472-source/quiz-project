// src/app/routes.js
import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home/Home";
import Admin from "./pages/Admin/Admin";
import NotFound from "./pages/NotFound/NotFound";

export const router = createBrowserRouter([
  
  { path: "/",
    element: <Home />
  },
  {
    path: "/admin",
    element: <Admin />
  },
  {
    path: "*",
    element: <NotFound />
  }
]);