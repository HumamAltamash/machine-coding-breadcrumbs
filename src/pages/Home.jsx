import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // Add this import

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => {
        const slicedProducts = data.products.slice(0, 5);
        setProducts(slicedProducts);
      });
  }, []);

  return (
    <>
      <div>
        <h2>Home</h2>
        <p>Welcome to the home page!</p>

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
        <Link to="/products">
          <button style={{ marginTop: "1rem" }}>View All Products</button>
        </Link>
      </div>
    </>
  );
}

export default Home;
