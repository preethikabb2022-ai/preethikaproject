
import { Link } from "react-router-dom";
import { ShoppingBag, Star } from "lucide-react";

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>

        <span className="product-tag">{product.tag}</span>

        <button
          className="quick-add"
          onClick={() => onAdd(product)}
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingBag size={17} />
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>

        <Link to={`/product/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>

        <div className="product-rating">
          <Star size={13} fill="currentColor" />
          {product.rating}
        </div>

        <div className="product-price">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
        </div>
      </div>
    </article>
  );
}
