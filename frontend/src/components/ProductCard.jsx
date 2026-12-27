
function ProductCard({ name, price, description, category,onEdit, onDelete }) {
  return (
    <div className="product-card">
      <div className="product-image">
        {name.charAt(0).toUpperCase()}
      </div>

      <div className="product-details">
        <h3>{name}</h3>
        <p>{description || "No description available"}</p>
        <span className="product-category">{category || "Uncategorized"}</span>
      </div>

      <div className="product-price">
        ₹{Number(price).toLocaleString("en-IN")}
      </div>

      <div className="product-actions">
        <button
          className="edit-button"
          onClick={onEdit}
          type="button"
        >
          Edit
        </button>

        <button
          className="delete-button"
          onClick={onDelete}
          type="button"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
