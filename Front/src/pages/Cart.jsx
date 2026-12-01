import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../store/cart.store";
import parsePrice from "../functions/parsePrice";

const Cart = () => {
  const navigate = useNavigate();
  const productFromCart = useStore((state) => state.productsCart);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    const count = productFromCart.reduce(
      (acc, product) => acc + product.quantity,
      0
    );
    const price = productFromCart.reduce(
      (acc, product) => acc + product.price * product.quantity,
      0
    );
    setTotalCount(count);
    setTotalPrice(price);
  }, [productFromCart]);

  const handleRemoveProduct = (productId) => {
    useStore.setState((state) => ({
      productsCart: state.productsCart.filter(
        (product) => product.product_id !== productId
      ),
    }));
  };

  const handleQuantity = (productId, value) => {
    const newQuantity = parseInt(value);
    if (isNaN(newQuantity)) return;
    useStore.setState((state) => ({
      productsCart: state.productsCart.map((prod) =>
        prod.product_id === productId ? { ...prod, quantity: newQuantity } : prod
      ),
    }));
  };

  if (productFromCart.length === 0) {
    return (
      <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-32 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-texto sm:text-5xl">
          Tu carrito <span className="font-serif font-normal italic">está vacío.</span>
        </h1>
        <p className="mt-4 text-texto/75">Todavía no agregaste productos.</p>
        <Link to="/" className="btn-primary mt-8">
          Ver productos
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight text-texto sm:text-5xl">
        Tu <span className="font-serif font-normal italic">carrito.</span>
      </h1>

      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-4">
          {productFromCart.map((product) => (
            <li key={product.product_id} className="card flex flex-col gap-5 p-4 sm:flex-row sm:items-center">
              <div className="dot-grid grid size-28 shrink-0 place-items-center overflow-hidden rounded-2xl bg-texto/5">
                <img src={product.image} alt={product.product_name} className="h-full w-full object-contain p-2" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-texto">{product.product_name}</h3>
                <p className="mt-1 tabular-nums text-texto/80">$ {parsePrice(product.price)}</p>
                <button
                  onClick={() => handleRemoveProduct(product.product_id)}
                  className="mt-2 text-sm text-texto/75 underline underline-offset-4 hover:text-texto cursor-pointer"
                >
                  Eliminar
                </button>
              </div>
              <label className="flex items-center gap-3 text-sm text-texto/75">
                Cantidad
                <input
                  type="number"
                  name="count"
                  min="1"
                  max="10"
                  value={product.quantity}
                  onChange={(e) => handleQuantity(product.product_id, e.target.value)}
                  className="field w-20 rounded-full py-2 text-center tabular-nums"
                />
              </label>
            </li>
          ))}
        </ul>

        <aside className="card p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold text-texto">Resumen de compra</h2>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between text-texto/80">
              <dt>Productos ({totalCount})</dt>
              <dd className="tabular-nums">$ {parsePrice(totalPrice)}</dd>
            </div>
            <div className="flex justify-between text-texto/80">
              <dt>Envío</dt>
              <dd>Gratis</dd>
            </div>
            <div className="flex justify-between border-t border-texto/10 pt-4 text-lg font-bold text-texto">
              <dt>Total</dt>
              <dd className="tabular-nums">$ {parsePrice(totalPrice)}</dd>
            </div>
          </dl>
          <button onClick={() => navigate("/confirm")} className="btn-primary mt-6 w-full py-3">
            Comprar
          </button>
        </aside>
      </div>
    </section>
  );
};

export default Cart;
