
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Heart } from "lucide-react";
import ProductCard from "../components/ProductCard";

export default function Home({ products, onAdd }) {
  const featured = products.slice(0, 4);

  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <Sparkles size={15} /> LITTLE THINGS, BIG HAPPINESS
          </span>

          <h1>
            Find your
            <br />
            little <em>happy place.</em>
          </h1>

          <p>
            Thoughtfully picked treasures, pretty essentials
            and everyday favourites made to make you smile.
          </p>

          <Link to="/shop" className="primary-btn">
            Explore collection <ArrowRight size={17} />
          </Link>

          <div className="hero-note">
            <Heart size={15} />
            Curated with love, just for you.
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000"
            alt="Beautiful curated fashion collection"
          />
          <div className="floating-note">
            <span>♡</span>
            Made for lovely days
          </div>
        </div>
      </section>

      <section className="category-section">
        <div className="section-heading">
          <span className="eyebrow">A LITTLE SOMETHING FOR EVERYONE</span>
          <h2>Shop by <em>category</em></h2>
        </div>

        <div className="category-grid">
          {[
            {
              name: "Accessories",
              image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500"
            },
            {
              name: "Beauty",
              image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500"
            },
            {
              name: "Lifestyle",
              image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=500"
            },
            {
              name: "Jewellery",
              image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500"
            }
          ].map((category) => (
            <Link
              to={`/shop?category=${encodeURIComponent(category.name)}`}
              className="category-card"
              key={category.name}
            >
              <img src={category.image} alt={category.name} loading="lazy" />
              <div>
                <h3>{category.name}</h3>
                <span>Discover more ↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <span className="eyebrow">HANDPICKED FOR YOU ♡</span>
          <h2>Our little <em>favourites</em></h2>
          <p>Things we think you'll fall in love with.</p>
        </div>

        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={onAdd}
            />
          ))}
        </div>

        <div className="center-btn">
          <Link to="/shop" className="outline-btn">
            View all products <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="story-section" id="about">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=900"
            alt="A cosy, beautiful lifestyle space"
            loading="lazy"
          />
        </div>

        <div className="story-content">
          <span className="eyebrow">A NOTE FROM LUMI</span>
          <h2>Life is made of little <em>moments.</em></h2>
          <p>
            We believe the smallest things can bring the
            biggest smiles. From everyday essentials to
            thoughtful little treasures, every find at
            LUMI is chosen to add a little magic to your day.
          </p>
          <Link to="/shop" className="primary-btn">
            Find your favourite <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="promise-section">
        <div>
          <span>♡</span>
          <h3>Curated with love</h3>
          <p>Special finds picked just for you.</p>
        </div>

        <div>
          <span>✿</span>
          <h3>Thoughtful shopping</h3>
          <p>Little details, lovely experiences.</p>
        </div>

        <div>
          <span>✧</span>
          <h3>Everyday happiness</h3>
          <p>Making ordinary days feel special.</p>
        </div>
      </section>

    </div>
  );
}
