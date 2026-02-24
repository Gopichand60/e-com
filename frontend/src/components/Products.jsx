import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Products() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sort, setSort] = useState("");

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching Products", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add to cart via backend
  const addToCart = async (product) => {
    try {
      const res = await fetch("http://localhost:5000/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: product._id,
          quantity: 1,
        }),
      });

      if (!res.ok) throw new Error("Failed to add product");

      alert(`${product.name} added to cart!`);
      // Redirect to cart page using React Router
      navigate('/cart');
    } catch (err) {
      console.error(err);
      alert("Error adding to cart");
    }
  };

  // Get unique categories
  const categories = [...new Set(products.map((p) => p.category))];

  // Filter, search and sort
  let displayedProducts = products
    .filter((p) =>
      search
        ? p.name.toLowerCase().includes(search.toLowerCase())
        : true
    )
    .filter((p) =>
      selectedCategory
        ? p.category === selectedCategory
        : true
    );

  if (sort === "ascending") {
    displayedProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "descending") {
    displayedProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="products-container">
      <h2>Products</h2>

      <div className="products-layout">

        {/* Sidebar */}
        <div className="sidebar">
          <h3>Categories</h3>
          <button onClick={() => setSelectedCategory("")}>
            All
          </button>

          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="products-main">

          {/* Filters */}
          <div className="filters">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by product name"
              className="input-field"
            />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="input-field"
            >
              <option value="">Sort by Price</option>
              <option value="ascending">Low to High</option>
              <option value="descending">High to Low</option>
            </select>
          </div>

          {/* Product List */}
          <div className="products-grid">
            {displayedProducts.map((product) => (
              <div key={product._id} className="product-card">
                <h4>{product.name}</h4>
                <p>Category: {product.category}</p>
                <p>₹{product.price}</p>
                <button onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

export default Products;
