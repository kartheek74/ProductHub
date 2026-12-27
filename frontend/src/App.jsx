
import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [message, setMessage] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setFetchError("");

      const response = await axios.get(
        "http://localhost:5000/api/products"
      );

      setProducts(response.data);
    } catch (error) {
      console.log(error);
      setFetchError("Unable to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOrder === "lowToHigh") {
        return a.price - b.price;
      }

      if (sortOrder === "highToLow") {
        return b.price - a.price;
      }

      return 0;
    });

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };


  const handleEdit = (product) => {
  setEditingId(product._id);
    setName(product.name);
    setPrice(product.price);
    setDescription(product.description || "");

    setMessage("");
    setSubmitError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/products/${id}`
      );

      setProducts((previous) =>
        previous.filter((product) => product._id !== id)
      );

      setMessage("Product deleted successfully!");
      setSubmitError("");
    } catch (error) {
      console.log(error);
      setSubmitError("Unable to delete product. Please try again.");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setSubmitError("");
    setSubmitting(true);

    try {
      let response;

      if (editingId) {
        response = await axios.put(
          `http://localhost:5000/api/products/${editingId}`,
          {
            name,
            price: Number(price),
            description,
          }
        );

        setProducts((previous) =>
          previous.map((product) =>
            product._id === editingId ? response.data : product
          )
        );

        setMessage("Product updated successfully!");
      } else {
        response = await axios.post(
          "http://localhost:5000/api/products",
          {
            name,
            price: Number(price),
            description,
          }
        );

        setProducts((previous) => [...previous, response.data]);

        setMessage("Product added successfully!");
      }

      setName("");
      setPrice("");
      setDescription("");
      setEditingId(null);

    } catch (error) {
      console.log(error);
      setSubmitError("Unable to save product. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };


  return (
    <div className={`app-container ${darkMode ? "dark" : ""}`}>
      <header className="navbar">
        <div
        className="brand"
        onClick={() => window.location.reload()}
        title="Refresh page"
        style={{ cursor: "pointer" }}
      >
        <div className="brand-icon">P</div>
        <span>Product<span className="brand-highlight">Hub</span></span>
      </div>

      <div className="navbar-search">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <div className="navbar-category">
        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
          <option value="Furniture">Furniture</option>
          <option value="Clothing">Clothing</option>
          <option value="Home Appliances">Home Appliances</option>
        </select>
      </div>
      <div className="navbar-sort">
        <select
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="default">Sort By: Default</option>
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
        </select>
      </div>
      
        <button
          className="dark-mode-toggle"
          onClick={() => setDarkMode((prev) => !prev)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      <main className="main-content">
        <section className="welcome-section">
          <div>
            <h1>Product Management</h1>
            <p className="subtitle">
              Manage and organize all your products in one place.
            </p>
          </div>
          
          
          <div className="product-count">
            <span className="count-label">TOTAL PRODUCTS</span>
            <strong>{products.length}</strong>
          </div>
        </section>

        <section className="content-grid">
          <div className="form-panel">
            <div className="panel-heading">
              <div>
                <h2>Add New Product</h2>
                <p>Enter the details of your product below.</p>
              </div>
              <span className="plus-icon">+</span>
            </div>

            <form onSubmit={handleSubmit}>
              <label htmlFor="productName">Product Name</label>
              <input
                id="productName"
                type="text"
                placeholder="e.g. Wireless Keyboard"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />

              <label htmlFor="productPrice">Price (₹)</label>
              <input
                id="productPrice"
                type="number"
                placeholder="e.g. 1500"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                min="0"
                step="0.01"
                required
              />

              <label htmlFor="productDescription">
                Description
              </label>
              <textarea
                id="productDescription"
                placeholder="Write a short product description..."
                value={description}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
                rows="4"
              />

              <button type="submit" disabled={submitting}>
                {submitting
                  ? "Saving..."
                  : editingId
                    ? "Update Product"
                    : "Add Product"}
              </button>

              {message && <p className="success-message">{message}</p>}
              {submitError && (
                <p className="error-message">{submitError}</p>
              )}
            </form>
          </div>

          <div className="products-panel">
            <div className="panel-heading">
              <div>
                <h2>Available Products</h2>
                <p>Products retrieved from your database.</p>
              </div>

              <button
                className="refresh-button"
                onClick={fetchProducts}
                type="button"
                disabled={loading}
              >
                ↻ Refresh
              </button>
            </div>

            {loading && (
              <p className="status-message">Loading products...</p>
            )}

            {fetchError && (
              <div className="empty-state">
                <p className="error-message">{fetchError}</p>
                <button className="retry-button" onClick={fetchProducts}>
                  Try Again
                </button>
              </div>
            )}

            {!loading && !fetchError && filteredProducts.length === 0 && (
              <div className="empty-state">
                <div className="empty-icon">□</div>
                <h3>
                  {searchTerm ? "No matching products found" : "No products yet"}
                </h3>
                <p>
                  {searchTerm
                    ? "Try searching with a different product name."
                    : "Add your first product using the form."}
                </p>
              </div>
            )}

            {!loading && !fetchError && filteredProducts.length > 0 && (
              <div className="products-list">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product._id}
                    name={product.name}
                    price={product.price}
                    description={product.description}
                    category={product.category}
                    onEdit={() => handleEdit(product)}
                    onDelete={() => handleDelete(product._id)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <footer className="footer">
          Built with React, Express, Node.js and MongoDB
        </footer>
      </main>
    </div>
  );
}

export default App;