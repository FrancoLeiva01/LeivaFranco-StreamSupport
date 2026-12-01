import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../store/cart.store";
import parsePrice from "../functions/parsePrice";

const ConfirmBuy = () => {
  const [purchaseConfirmed, setPurchaseConfirmed] = useState(false);
  const productsCart = useStore((state) => state.productsCart);

  if (productsCart.length === 0) {
    return (
      <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-32 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-texto sm:text-5xl">
          Tu carrito <span className="font-serif font-normal italic">está vacío.</span>
        </h1>
        <p className="mt-4 text-texto/75">No tenés compras pendientes.</p>
        <Link to="/" className="btn-primary mt-8">
          Ver productos
        </Link>
      </section>
    );
  }

  const totalPrice = productsCart.reduce(
    (acc, product) => acc + product.price * product.quantity,
    0
  );

  const handleConfirmPurchase = () => {
    // Aquí agregaria la lógica adicional para enviar la información de la compra al servidor
    setPurchaseConfirmed(true);
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <p className="eyebrow">Stream Support</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-texto sm:text-5xl">
        Confirmá tu <span className="font-serif font-normal italic">compra.</span>
      </h1>

      <div className="card mt-10 p-6 sm:p-8">
        <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-texto/75">
          Detalles del pedido
        </h2>
        <ul className="mt-4 divide-y divide-texto/10">
          {productsCart.map((product) => (
            <li key={product.product_id} className="flex items-baseline justify-between gap-4 py-4">
              <div>
                <p className="font-semibold text-texto">{product.product_name}</p>
                <p className="text-sm text-texto/75">Cantidad: {product.quantity}</p>
              </div>
              <p className="tabular-nums text-texto">
                $ {parsePrice(product.price * product.quantity)}
              </p>
            </li>
          ))}
        </ul>

        <dl className="space-y-3 border-t border-texto/10 pt-5 text-sm">
          <div className="flex justify-between text-texto/80">
            <dt>Envío</dt>
            <dd>Gratis</dd>
          </div>
          <div className="flex justify-between text-lg font-bold text-texto">
            <dt>Total</dt>
            <dd className="tabular-nums">$ {parsePrice(totalPrice)}</dd>
          </div>
          <div className="pt-2 text-texto/75">
            <dt className="inline">Dirección de entrega: </dt>
            <dd className="inline text-texto">Calle Evergreen Terrace 742 en Springfield</dd>
          </div>
        </dl>

        <button
          onClick={handleConfirmPurchase}
          disabled={purchaseConfirmed}
          className="btn-primary mt-8 w-full py-3"
        >
          {purchaseConfirmed ? "Compra confirmada" : "Confirmar compra"}
        </button>
        {purchaseConfirmed && (
          <p role="status" className="mt-4 text-center text-sm font-medium text-texto">
            ✓ ¡Compra realizada exitosamente!
          </p>
        )}
      </div>
    </section>
  );
};

export default ConfirmBuy;
