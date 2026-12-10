
import { Link, useParams } from "react-router-dom";
import { ShoppingBag, Star, ArrowLeft } from "lucide-react";

export default function Product({ products, onAdd }) {
  const { id } = useParams();

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="empty-state">
        <h2>Oops! Product not found ♡</h2>
        <Link to="/shop" className="primary-btn">
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <section className="product-detail">
      <Link to="/shop" className="back-link">
        <ArrowLeft size={16} /> Back to collection
      </Link>

      <div className="detail-layout">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-content">
          <span className="eyebrow">{product.category}</span>

          <h1>{product.name}</h1>

          <div className="detail-rating">
            <Star size={16} fill="currentColor" />
            {product.rating} / 5
            <span>Customer favourite</span>
          </div>

          <div className="detail-price">
            <strong>₹{product.price.toLocaleString("en-IN")}</strong>
            <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
          </div>

          <p className="detail-description">
            {product.description}
          </p>

          <div className="detail-note">
            ♡ A little something to make your day special.
          </div>

          <button
            className="primary-btn add-to-cart"
            onClick={() => onAdd(product)}
          >
            <ShoppingBag size={18} />
            Add to bag
          </button>

          <div className="product-benefits">
            <p>✧ Carefully curated products</p>
            <p>✧ Secure demo shopping experience</p>
            <p>✧ Free shipping above ₹999</p>
          </div>
        </div>
      </div>
    </section>
  );
}
