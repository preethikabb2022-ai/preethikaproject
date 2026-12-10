
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

export default function Shop({ products, onAdd }) {
  const [searchParams] = useSearchParams();

  const initialCategory = searchParams.get("category") || "All";

  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("default");

  const categories = [
    "All",
    "Accessories",
    "Beauty",
    "Lifestyle",
    "Jewellery"
  ];

  const filteredProducts = useMemo(() => {
    let items = category === "All"
      ? [...products]
      : products.filter(p => p.category === category);

    if (sort === "low") {
      items.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      items.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      items.sort((a, b) => b.rating - a.rating);
    }

    return items;
  }, [products, category, sort]);

  return (
    <div className="shop-page">
      <section className="shop-banner">
        <span className="eyebrow">THE LUMI COLLECTION</span>
        <h1>Little things, <em>lovely finds.</em></h1>
        <p>Explore our collection of everyday favourites.</p>
      </section>

      <section className="shop-container">
        <div className="shop-toolbar">
          <div className="filter-buttons">
            {categories.map(item => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            aria-label="Sort products"
          >
            <option value="default">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <p className="results-count">
          Showing {filteredProducts.length} lovely finds ♡
        </p>

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={onAdd}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No products found ♡</h2>
            <p>Try exploring another category.</p>
          </div>
        )}
      </section>
    </div>
  );
}
