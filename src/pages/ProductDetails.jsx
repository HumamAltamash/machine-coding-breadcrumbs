import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data); // Fix: use data, not data.products
      });
  }, [id]);

  return (
    <div>
      <h1>Product Details</h1>
      {product ? (
        <div>
          <h2>{product.title}</h2>
          <img
            src={product.thumbnail}
            alt={product.title}
            style={{ width: "200px", height: "200px", objectFit: "cover" }}
          />
          <p>
            <strong>Brand:</strong> {product.brand}
          </p>
          <p>
            <strong>Category:</strong> {product.category}
          </p>
          <p>
            <strong>Price:</strong> ${product.price}
          </p>
          <p>
            <strong>Discount:</strong> {product.discountPercentage}%
          </p>
          <p>
            <strong>Stock:</strong> {product.stock}
          </p>
          <p>
            <strong>Availability:</strong>{" "}
            {product.availabilityStatus || "Check availability"}
          </p>
          <p>
            <strong>Description:</strong> {product.description}
          </p>
          <p>
            <strong>Rating:</strong> {product.rating}
          </p>
          <p>
            <strong>Tags:</strong> {product.tags && product.tags.join(", ")}
          </p>
          <p>
            <strong>SKU:</strong> {product.sku}
          </p>
          <p>
            <strong>Warranty:</strong> {product.warrantyInformation}
          </p>
          <p>
            <strong>Shipping:</strong> {product.shippingInformation}
          </p>
          <p>
            <strong>Return Policy:</strong> {product.returnPolicy}
          </p>
          <p>
            <strong>Minimum Order Quantity:</strong>{" "}
            {product.minimumOrderQuantity}
          </p>
          <p>
            <strong>Barcode:</strong> {product.meta?.barcode}
            {product.meta?.qrCode && (
              <img
                src={product.meta.qrCode}
                alt="QR Code"
                style={{ width: "60px", height: "60px", marginLeft: "10px" }}
              />
            )}
          </p>
          <div>
            <strong>Reviews:</strong>
            <ul>
              {product.reviews &&
                product.reviews.map((review, idx) => (
                  <li key={idx}>
                    <strong>{review.reviewerName}</strong> ({review.rating}/5):{" "}
                    {review.comment}
                  </li>
                ))}
            </ul>
          </div>
        </div>
      ) : (
        <p>Loading product details...</p>
      )}
    </div>
  );
}

export default ProductDetails;
