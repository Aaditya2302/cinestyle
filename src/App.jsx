import { useState } from "react";
import HomePage from "./Components/Pages/HomePage.jsx";
import ProductDetailPage from "./Components/Pages/ProductDetailPage.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./Components/ScrollToTop.jsx";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/character/:id" element={<ProductDetailPage />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
