import { Routes, Route, useLocation } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Hero from "./components/Hero";
import MainLayoutRoutes from "./MainLayoutRoutes";
import Home from "./pages/Home";
import { useAuthStore } from "./store/auth.store";
import Navbar from "./components/Navbar";
import DetailProduct from "./pages/DetailProduct";
import Footer from "./components/Footer";

function App() {
  const isAuth = useAuthStore((state) => state.isAuth);
  const location = useLocation();

  const isLoginOrRegister =
    location.pathname === "/login" || location.pathname === "/register";

  const isHome = location.pathname === "/";

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      {isHome && <Hero />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/detailproduct/:id" element={<DetailProduct />} />
          <Route path="*" element={<MainLayoutRoutes isAllowed={isAuth} />} />
        </Routes>
      </main>
      {!isLoginOrRegister && (isAuth || isHome) && <Footer />}
    </div>
  );
}

export default App;
