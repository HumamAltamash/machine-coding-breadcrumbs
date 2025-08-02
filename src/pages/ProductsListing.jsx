import { useState, useEffect } from "react";

function ProductsListing() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.products);
      });
  }, []);

  return (
    <>
      <div className="products-listing">
        <h1>Products Listing</h1>
        <span>Products:</span>
        <ul>
          {products.map((product) => (
            <li
              key={product.id}
              style={{
                marginBottom: "1rem",
                listStyle: "none",
                border: "1px solid #eee",
                padding: "10px",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                style={{
                  width: 60,
                  height: 60,
                  objectFit: "cover",
                  marginRight: 16,
                  borderRadius: 4,
                }}
              />
              <div>
                <strong>
                  <a
                    href={`/products/${product.id}`}
                    style={{ color: "#007bff", textDecoration: "none" }}
                  >
                    {product.title}
                  </a>
                </strong>
                <br />
                <span>Brand: {product.brand}</span> <br />
                <span>Price: ${product.price}</span> <br />
                <span>Rating: {product.rating}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default ProductsListing;
