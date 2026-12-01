import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useStore } from "../store/cart.store";
import parsePrice from "../functions/parsePrice";
import { DotGrid, GhostWord, Rings } from "../components/Decor";
import { getProductoById } from "../data/productos";

const DetailProduct = () => {
  const { id } = useParams();
  const setProductToCart = useStore((state) => state.setProductToCart);
  const [productDetail, setProductDetail] = useState([]);
  const [added, setAdded] = useState(false);

  async function initialData(id) {
    await getProductoById(id)
      .then((p) => setProductDetail(p ?? {}))
      .catch((err) => console.log(err));
  }

  useEffect(() => {
    initialData(id);
  }, [id]);

  const ghost = productDetail?.product_name?.split(" ")[0] ?? "";

  const handleAdd = () => {
    setProductToCart(productDetail);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section className="relative isolate overflow-hidden">
      <DotGrid />
      <GhostWord className="left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-[24vw]">
        {ghost}
      </GhostWord>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        {/* Producto grande y centrado */}
        <div className="relative grid aspect-square place-items-center">
          <Rings className="aspect-square w-full" />
          {productDetail.image && (
            <img
              src={productDetail.image}
              alt={productDetail.product_name}
              className="relative w-3/4 rounded-3xl object-contain drop-shadow-[0_40px_60px_rgb(0_0_0/0.55)]"
            />
          )}
        </div>

        <div>
          <span className="chip-new">New</span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-texto sm:text-6xl">
            {productDetail.product_name}
          </h1>
          <p className="mt-6 max-w-prose text-base leading-relaxed text-texto/80">
            {productDetail.product_description}
          </p>

          <div className="mt-8 border-t border-texto/10 pt-8">
            <p className="text-4xl font-bold tabular-nums text-texto">
              $ {parsePrice(productDetail.price)}
            </p>
            <a
              href="#"
              className="mt-2 inline-block text-sm text-texto/75 underline underline-offset-4 hover:text-texto"
            >
              Ver los medios de pago
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button onClick={handleAdd} className="btn-primary px-8 py-3 text-base">
              Añadir al carrito
            </button>
            <span role="status" className="text-sm text-texto/80">
              {added ? "✓ Agregado al carrito" : ""}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DetailProduct;
