import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
<<<<<<< HEAD
=======

>>>>>>> e7f5060 (final commit)

export default function AdminLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
<<<<<<< HEAD
      <Footer/>
=======
   <Footer/>
>>>>>>> e7f5060 (final commit)
    </>
  );
}
