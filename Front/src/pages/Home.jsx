import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import parsePrice from "../functions/parsePrice";
import { useStore } from "../store/cart.store";
import { getCategorias, getProductos } from "../data/productos";

const Select = ({ label, id, children, onChange }) => (
  <label htmlFor={id} className="flex flex-col gap-1.5 text-xs font-medium text-texto/75">
    {label}
    <span className="relative">
      <select
        id={id}
        name={id}
        onChange={onChange}
        className="field cursor-pointer appearance-none rounded-full py-2.5 pr-10 text-sm sm:min-w-52"
      >
        {children}
      </select>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 size-3.5 -translate-y-1/2 text-texto"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </span>
  </label>
);

const Home = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [productosFiltrados, setProductosFiltrados] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaSeleccionada, setCategoriaseleccionada] = useState("0");
  const [precioSeleccionado, setPrecioSeleccionado] = useState("0");
  const [loading, setLoading] = useState(true);
  const searchTerm = useStore((state) => state.searchTerm);

  async function initialProducts() {
    await getProductos()
      .then(setProducts)
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }

  async function initialCategorias() {
    await getCategorias()
      .then(setCategorias)
      .catch((err) => console.log(err));
  }

  useEffect(() => {
    initialProducts();
    initialCategorias();
  }, []);

  useEffect(() => {
    let productosFiltradosPorCategoria = products;
    if (categoriaSeleccionada !== "0") {
      productosFiltradosPorCategoria = products.filter(
        (product) =>
          product.id_category.toString() === categoriaSeleccionada.toString()
      );
    }

    let productosFiltradosPorPrecio = productosFiltradosPorCategoria;
    if (precioSeleccionado !== "0") {
      const [min, max] = precioSeleccionado.split("-");
      productosFiltradosPorPrecio = productosFiltradosPorCategoria.filter(
        (product) =>
          product.price >= parseFloat(min) && product.price <= parseFloat(max)
      );
    }

    setProductosFiltrados(productosFiltradosPorPrecio);
  }, [categoriaSeleccionada, precioSeleccionado, products]);

  useEffect(() => {
    const filteredProducts = products.filter((product) =>
      product.product_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setProductosFiltrados(filteredProducts);
  }, [searchTerm]);

  return (
    <section id="productos" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-16 sm:px-6">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Catálogo</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-texto sm:text-5xl">
            Productos <span className="font-serif font-normal italic">destacados.</span>
          </h2>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Select
            label="Categoría"
            id="categorias"
            onChange={(e) => setCategoriaseleccionada(e.target.value)}
          >
            <option value="0">Ver todas</option>
            {categorias.map((categoria) => (
              <option key={categoria.id_category} value={categoria.id_category}>
                {categoria.name}
              </option>
            ))}
          </Select>
          <Select
            label="Precio"
            id="precios"
            onChange={(e) => setPrecioSeleccionado(e.target.value)}
          >
            <option value="0">Ver todos</option>
            <option value="0-150000">Hasta $ 150.000</option>
            <option value="150000-500000">$ 150.000 – $ 500.000</option>
            <option value="500000-99999999">Más de $ 500.000</option>
          </Select>
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {productosFiltrados.length ? (
          productosFiltrados.map((p) => (
            <article
              key={p.product_name}
              className="card group flex flex-col p-3 transition hover:border-texto/25"
            >
              <div className="dot-grid relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl bg-texto/5">
                <img
                  src={p.image}
                  alt={p.product_name}
                  className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                <h3 className="text-lg font-semibold leading-snug text-texto">
                  {p.product_name}
                </h3>
                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <p className="text-xl font-bold tabular-nums text-texto">
                    $ {parsePrice(p.price)}
                  </p>
                  <button
                    onClick={() => navigate(`/detailproduct/${p.product_id}`)}
                    className="btn-ghost px-5 py-2"
                  >
                    Ver
                  </button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <p className="col-span-full py-20 text-center text-texto/75">
            {loading
              ? "Cargando productos…"
              : products.length
              ? "No hay productos que coincidan con los filtros."
              : "No se pudieron cargar los productos."}
          </p>
        )}
      </div>
    </section>
  );
};

export default Home;
