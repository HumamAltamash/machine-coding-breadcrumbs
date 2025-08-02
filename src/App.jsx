import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import ProductDetails from "./pages/ProductDetails";
import ProductsListing from "./pages/ProductsListing";
import Breadcrumbs from "./BreadCrumbs";

function App() {
  return (
    <BrowserRouter>
      <div>
        <h1>My Store</h1>
        <Breadcrumbs />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductsListing />} />
          <Route path="/products/:id" element={<ProductDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
