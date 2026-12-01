import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";
import { useStore } from "../store/cart.store";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const isAuth = useAuthStore((state) => state.isAuth);
  const logout = useAuthStore((state) => state.logout);
  const setSearchTerm = useStore((state) => state.setSearchTerm);
  const cartCount = useStore((state) =>
    state.productsCart.reduce((acc, p) => acc + p.quantity, 0)
  );
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-texto/10 bg-fondo/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <Link to="/" className="text-sm font-bold uppercase tracking-[0.18em] text-texto">
          Stream
          <span className="font-serif text-lg font-normal normal-case italic tracking-normal">
            {" "}Support
          </span>
        </Link>

        {isAuth && (
          <div className="order-last w-full sm:order-0 sm:ml-auto sm:w-72">
            <label htmlFor="site-search" className="sr-only">
              Buscar productos
            </label>
            <input
              className="field rounded-full py-2 text-sm"
              type="search"
              id="site-search"
              name="buscador"
              placeholder="Buscar…"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        )}

        <div className="ml-auto flex items-center gap-2 sm:ml-0">
          <ThemeToggle />
          {isAuth && (
            <button
              onClick={() => navigate("/cart")}
              className="flex items-center rounded-full px-4 py-2 text-sm font-medium text-texto/80 transition hover:text-texto cursor-pointer"
            >
              Carrito
              {cartCount > 0 && (
                <span className="ml-1.5 inline-grid h-5 min-w-5 place-items-center rounded-full bg-texto px-1 text-xs font-semibold text-fondo">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {!isAuth ? (
            <button onClick={() => navigate("/login")} className="btn-primary py-2">
              Acceder
            </button>
          ) : (
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="btn-ghost py-2"
            >
              Salir
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
