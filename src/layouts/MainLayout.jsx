 import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      <Navbar />

      <main className="pt-16 min-h-screen bg-[#050505]">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default MainLayout;