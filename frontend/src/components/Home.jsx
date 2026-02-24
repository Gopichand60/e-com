import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <h1>Upgrade Your Lifestyle Today</h1>
          <p>Explore premium products at the best prices.</p>
          <Link to="/products" className="btn-hero">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
              alt="Electronics"
            />
            <h4>Electronics</h4>
          </div>

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1521334884684-d80222895322"
              alt="Fashion"
            />
            <h4>Fashion</h4>
          </div>

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1505691938895-1758d7feb511"
              alt="Home"
            />
            <h4>Home & Living</h4>
          </div>

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796"
              alt="Accessories"
            />
            <h4>Accessories</h4>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;