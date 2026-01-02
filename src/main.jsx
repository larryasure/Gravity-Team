import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./Roots/RootLayout.jsx";
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import WorkWithUs from "./Pages/WorkWithUs.jsx";
import Blog from "./Pages/Blog.jsx";
import Algorithmic from "./Components/Algorithmic.jsx";
import Liquidity from "./Components/Liquidity.jsx";
import Projects from "./Components/Projects.jsx";
import Exchanges from "./Components/Exchanges.jsx";
import ErrorPage from "./Pages/ErrorPage.jsx";
import ContactUs from "./Pages/ContactUs.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,

    children: [
      { index: true, Component: Home },
      { path: "blog", Component: Blog },
      { path: "about", Component: About },
      { path: "workwithus", Component: WorkWithUs },
      { path: "algorithmic", Component: Algorithmic },
      { path: "liquidity", Component: Liquidity },
      { path: "projects", Component: Projects },
      { path: "exchanges", Component: Exchanges },
      { path: "contactus", Component: ContactUs },

      
      { path: "*", Component: ErrorPage },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
