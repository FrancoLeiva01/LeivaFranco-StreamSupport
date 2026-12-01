import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";
import { DotGrid, GhostWord, Rings } from "./Decor";

function Hero() {
  const username = useAuthStore((state) => state.username);
  const isAuth = useAuthStore((state) => state.isAuth);
  const navigate = useNavigate();

  return (
    <section className="relative isolate overflow-hidden">
      <DotGrid />
      <Rings className="-z-10 aspect-square w-[min(1000px,170vw)]" />
      <GhostWord className="left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-[30vw] sm:text-[22vw]">
        Stream
      </GhostWord>

      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-36">
        <span className="chip-new">New</span>
        <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight text-texto sm:text-7xl lg:text-8xl">
          Tu setup.{" "}
          <span className="block font-serif font-normal italic tracking-normal sm:inline">
            Otro nivel.
          </span>
        </h1>
        <p className="mt-5 max-w-xl text-base text-texto/80 sm:text-lg">
          {isAuth && username ? `Hola, ${username}. ` : ""}
          Equipos, periféricos y todo lo que necesitás para streamear.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#productos" className="btn-primary">
            Ver productos
          </a>
          <button
            onClick={() => navigate(isAuth ? "/cart" : "/register")}
            className="rounded-full px-4 py-2.5 text-sm font-medium text-texto/80 transition hover:text-texto cursor-pointer"
          >
            {isAuth ? "Mi carrito ›" : "Crear cuenta ›"}
          </button>
        </div>

      </div>
    </section>
  );
}

export default Hero;
