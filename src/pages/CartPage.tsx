import { Link } from 'react-router-dom';
import { useStore } from '../contexts/StoreContext';

function CartPage() {
  const { cart, updateQuantity, removeFromCart, cartTotal, clearCart } = useStore();

  if (cart.length === 0) {
    return (
      <section className="empty-state">
        <h1>Your cart is empty</h1>
        <p>Pick a few favorites and them to checkout.</p>
        <Link to="/movies" className="primary-button">
          Continue shopping
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-8">
      <section className="hero-card compact">
        <div>
          <p className="eyebrow">Checkout</p>
          <h1>Your movie queue is ready.</h1>
        </div>
      </section>

      <section className="cart-layout">
        <div className="cart-list">
          {cart.map((item) => (
            <article key={item.movie.id} className="cart-item">
              <div>
                <h3>{item.movie.title}</h3>
                <p>{item.movie.description}</p>
              </div>
              <div className="cart-controls">
                <label>
                  Qty
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(event) => updateQuantity(item.movie.id, Number(event.target.value))}
                  />
                </label>
                <button className="secondary-button" onClick={() => removeFromCart(item.movie.id)}>
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="summary-card">
          <h2>Order summary</h2>
          <div className="summary-row">
            <span>Items</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <button className="primary-button" onClick={clearCart}>
            Clear cart
          </button>
        </aside>
      </section>
    </div>
  );
}

export default CartPage;
