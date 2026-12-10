
import { Link } from "react-router-dom";
import { Search, ShoppingBag, Heart } from "lucide-react";

export default function Header({ count, onSearch }) {
  return (
    <header className="header">
      <div className="announcement">
        A little joy in every order ♡ Free shipping on orders above ₹999
      </div>

      <nav className="navbar">
        <Link to="/" className="logo">
          lumi<span>.</span>
          <small>THE LITTLE THINGS STORE</small>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <a href="/#about">Our Story</a>
          <a href="/#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <button onClick={onSearch} aria-label="Search products">
            <Search />
          </button>

          <button aria-label="Favourites">
            <Heart />
          </button>

          <Link to="/cart" className="cart-icon" aria-label="Shopping cart">
            <ShoppingBag />
            <span>{count}</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
