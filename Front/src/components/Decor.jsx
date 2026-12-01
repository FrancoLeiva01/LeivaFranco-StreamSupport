// Elementos decorativos del concepto "Producto nocturno":
// círculos concéntricos finos, grilla de puntitos y palabra gigante de fondo.

export function Rings({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${className}`}
    >
      {[1, 0.78, 0.56, 0.34].map((s) => (
        <div
          key={s}
          className="absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-texto/10"
          style={{ width: `${s * 100}%` }}
        />
      ))}
    </div>
  );
}

export function DotGrid({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)] ${className}`}
    />
  );
}

export function GhostWord({ children, className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute select-none whitespace-nowrap font-black uppercase leading-none tracking-tighter text-texto/[0.05] ${className}`}
    >
      {children}
    </span>
  );
}
