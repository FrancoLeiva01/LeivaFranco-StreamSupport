import { DotGrid, Rings } from "./Decor";

// Layout compartido por Login y Register
function AuthLayout({ title, accent, children }) {
  return (
    <section className="relative isolate flex min-h-[calc(100dvh-4rem)] items-center justify-center overflow-hidden px-4 py-16">
      <DotGrid />
      <Rings className="-z-10 aspect-square w-[min(900px,160vw)]" />
      <div className="w-full max-w-md">
        <p className="eyebrow text-center">Stream Support</p>
        <h1 className="mt-3 text-center text-4xl font-extrabold tracking-tight text-texto sm:text-5xl">
          {title} <span className="font-serif font-normal italic">{accent}</span>
        </h1>
        <div className="card mt-10 bg-fondo/90 p-6 backdrop-blur sm:p-8">{children}</div>
      </div>
    </section>
  );
}

export default AuthLayout;
