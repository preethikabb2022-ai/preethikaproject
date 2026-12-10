import { useEffect, useMemo, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";

import { products } from "./data/products";

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("lumi-cart")) || [];
    } catch {
      return [];
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("lumi-cart", JSON.stringify(cart));
  }, [cart]);

  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  const add = (product) => {
    setCart((oldCart) =>
      oldCart.some((item) => item.id === product.id)
        ? oldCart.map((item) =>
            item.id === product.id
              ? { ...item, qty: item.qty + 1 }
              : item
          )
        : [...oldCart, { ...product, qty: 1 }]
    );
  };

  const updateQty = (id, delta) => {
    setCart((oldCart) =>
      oldCart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const remove = (id) => {
    setCart((oldCart) =>
      oldCart.filter((item) => item.id !== id)
    );
  };

  const results = useMemo(
    () =>
      products.filter(
        (product) =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.category.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  );

  return (
    <>
      <Header
        count={count}
        onSearch={() => setSearchOpen(true)}
      />

      {searchOpen && (
        <div
          className="search-overlay"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="search-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="search-top">
              <Search />

              <input
                autoFocus
                placeholder="Search for something lovely..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />

              <button onClick={() => setSearchOpen(false)}>
                <X />
              </button>
            </div>

            {query && (
              <div className="search-results">
                {results.length > 0 ? (
                  results.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => {
                        navigate(`/product/${product.id}`);
                        setSearchOpen(false);
                        setQuery("");
                      }}
                    >
                      <img src={product.image} alt={product.name} />

                      <span>
                        {product.name}
                        <small>
                          {product.category} · ₹{product.price}
                        </small>
                      </span>
                    </button>
                  ))
                ) : (
                  <p>No little finds matched that search ♡</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <main>
        <Routes>
          <Route
            path="/"
            element={<Home products={products} onAdd={add} />}
          />

          <Route
            path="/shop"
            element={<Shop products={products} onAdd={add} />}
          />

          <Route
            path="/product/:id"
            element={<Product products={products} onAdd={add} />}
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onQty={updateQty}
                onRemove={remove}
              />
            }
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
