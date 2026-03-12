import { Link } from "react-router-dom";
import { useCartContext } from "../context/CartContext";
import { CheckoutForm } from "../components/CheckoutForm/CheckoutForm";
import styles from "./CartPage.module.css";

export default function CartPage() {
  const { state, dispatch, cartTotal } = useCartContext();

  if (state.items.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p className={styles.emptyMessage}>Your cart is empty.</p>
        <Link to="/" className={styles.browseLink}>
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>Your Cart</h1>

      <div className={styles.itemList}>
        {state.items.map((item) => (
          <div key={item.productId} className={styles.item}>
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={item.productName}
                className={styles.itemImage}
              />
            ) : (
              <div className={styles.itemPlaceholder} aria-hidden="true">
                📦
              </div>
            )}

            <div className={styles.itemDetails}>
              <p className={styles.itemName}>{item.productName}</p>
              <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>
            </div>

            <div className={styles.quantityControls}>
              <button
                type="button"
                className={styles.quantityButton}
                onClick={() =>
                  dispatch({
                    type: "UPDATE_QUANTITY",
                    payload: {
                      productId: item.productId,
                      quantity: Math.max(1, item.quantity - 1),
                    },
                  })
                }
                disabled={item.quantity === 1}
                aria-label={`Decrease quantity of ${item.productName}`}
              >
                −
              </button>
              <span className={styles.quantity}>{item.quantity}</span>
              <button
                type="button"
                className={styles.quantityButton}
                onClick={() =>
                  dispatch({
                    type: "UPDATE_QUANTITY",
                    payload: {
                      productId: item.productId,
                      quantity: Math.min(99, item.quantity + 1),
                    },
                  })
                }
                aria-label={`Increase quantity of ${item.productName}`}
              >
                +
              </button>
            </div>

            <p className={styles.lineTotal}>
              ${(item.price * item.quantity).toFixed(2)}
            </p>

            <button
              type="button"
              className={styles.removeButton}
              onClick={() =>
                dispatch({
                  type: "REMOVE_FROM_CART",
                  payload: { productId: item.productId },
                })
              }
              aria-label={`Remove ${item.productName} from cart`}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <p className={styles.total}>
          Total: <strong>${cartTotal.toFixed(2)}</strong>
        </p>
        <a href="#checkout" className={styles.checkoutButton}>
          Proceed to Checkout
        </a>
      </div>

      <section id="checkout" className={styles.checkoutSection}>
        <h2 className={styles.checkoutHeading}>Checkout</h2>
        <CheckoutForm />
      </section>
    </div>
  );
}
