import React from "react";
import Navbar from "../Components/Navbar";
import { Outlet, ScrollRestoration } from "react-router-dom";
import Footer from "../Components/Footer";

export default function RootLayout() {
  return (
    <div>
      <Navbar />
      <main>
        <ScrollRestoration/>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
