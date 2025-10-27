import { Outlet } from "react-router-dom";
import Navbar from "../Componennts/Navbar";
import Footer from "../Componennts/Footer";
import { useState } from "react";
import LoginModal from "../Pages/LoginPage";
import { useAuthStore } from "../../store/authStore";

export default function MainLayout() {
  const { openLogin, setOpenLogin } = useAuthStore();

  document.body.style.overflow = openLogin ? "hidden" : "auto";

  return (
    <div>
      <Navbar setOpenLogin={setOpenLogin} />
      <main>
        <LoginModal isOpen={openLogin} onClose={() => setOpenLogin(false)} />
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
