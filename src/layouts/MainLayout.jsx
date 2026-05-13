import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="bg-slate-950 text-white min-h-screen flex flex-col">

      <Navbar />

      <main className="flex-grow pt-24 px-4 sm:px-6 md:px-10 lg:px-16">
        <Outlet />
      </main>

      <Footer />

    </div>
  );
}

export default MainLayout;