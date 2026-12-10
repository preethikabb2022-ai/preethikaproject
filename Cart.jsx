
import { Link } from "react-router-dom";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";

export default function Cart({ cart, onQty, onRemove }) {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 49;
  const total = subtotal + shipping;

  return (
    <section className="cart-page">
      <div className="cart-heading">
        <span className="eyebrow">YOUR LITTLE COLLECTION</span>
        <h1>Your shopping <em>bag.</em></h1>
        <p>All your lovely finds, in one place ♡</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <ShoppingBag size={55} strokeWidth={1} />
          <h2>Your bag is waiting for something lovely!</h2>
          <p>You haven't added anything yet.</p>
          <Link to="/shop" className="primary-btn">
            Explore the collection
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map(item => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <span>{item.category}</span>
                  <h3>{item.name}</h3>
                  <strong>₹{item.price.toLocaleString("en-IN")}</strong>

                  <div className="quantity-control">
                    <button
                      onClick={() => onQty(item.id, -1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>

                    <span>{item.qty}</span>

                    <button
                      onClick={() => onQty(item.id, 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <button
                  className="remove-item"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={18} />
                </button>
              </article>
            ))}
          </div>

          <aside className="order-summary">
            <h2>Order summary ♡</h2>

            <div>
              <span>Subtotal</span>
              <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
            </div>

            <div>
              <span>Shipping</span>
              <strong>
                {shipping === 0 ? "FREE" : `₹${shipping}`}
              </strong>
            </div>

            {shipping > 0 && (
              <p className="shipping-note">
                Add ₹{999 - subtotal} more for free shipping!
              </p>
            )}

            <div className="summary-total">
              <span>Total</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>

            <button
              className="primary-btn checkout-btn"
              onClick={() =>
                alert("Thank you for shopping with LUMI! ♡ This is a demo checkout.")
              }
            >
              Proceed to checkout →
            </button>

            <Link to="/shop" className="continue-shopping">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
