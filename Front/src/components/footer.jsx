const contactos = [
  { prefix: "Contactanos", label: "+54 3834123456", href: "tel:+543834123456" },
  {
    prefix: "Correo",
    label: "MatiSiLeesEstoAprobame@gmail.com",
    href: "mailto:MatiSiLeesEstoAprobame@gmail.com",
  },
];

function Footer() {
  return (
    <footer className="mt-24 border-t border-texto/10">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight text-texto sm:text-5xl">
            Sobre <span className="font-serif font-normal italic">nosotros.</span>
          </h2>
          <ul className="mt-8 space-y-3 text-sm">
            {contactos.map((c) => (
              <li key={c.prefix} className="text-texto/75">
                {c.prefix}:{" "}
                <a href={c.href} className="break-all text-texto underline-offset-4 hover:underline">
                  {c.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#" className="text-texto underline-offset-4 hover:underline">
                Términos y condiciones
              </a>
            </li>
            <li>
              <a href="#" className="text-texto underline-offset-4 hover:underline">
                Trabajá con nosotros
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-texto/75">
            Dónde encontrarnos
          </p>
          <img
            className="mt-4 w-full rounded-3xl border border-texto/10 object-cover grayscale"
            src="https://storage.googleapis.com/support-forums-api/attachment/thread-9014924-11470506657998028469.JPG"
            alt="Mapa de ubicación"
          />
        </div>
      </div>
      <p className="border-t border-texto/10 py-6 text-center text-xs text-texto/75">
        © {new Date().getFullYear()} Stream Support
      </p>
    </footer>
  );
}

export default Footer;
