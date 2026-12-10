
import { Link } from "react-router-dom";
import { Camera, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content">

        <div className="footer-brand">
          <h2>
            lumi<span>.</span>
          </h2>

          <p>
            Little things, lovely moments.
            Bringing happiness to your everyday life.
          </p>

          <div className="social">
            <a
              href="https://www.instagram.com/"
              aria-label="Instagram"
              target="_blank"
              rel="noreferrer"
            >
              <Camera size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop all</Link>
          <Link to="/cart">Your cart</Link>
        </div>

        <div>
          <h4>Customer Care</h4>
          <a href="#contact">Contact us</a>
          <a href="#contact">Shipping information</a>
          <a href="#contact">FAQs</a>
        </div>

        <div>
          <h4>Stay in the loop ♡</h4>
          <p>Get little updates and lovely offers.</p>

          <form
            className="newsletter"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing! ♡");
              e.target.reset();
            }}
          >
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Email address"
              required
            />

            <button type="submit">Join</button>
          </form>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 LUMI. Made with <Heart size={13} /> and love.
        </p>

        <p>Little things make life beautiful.</p>
      </div>
    </footer>
  );
}
