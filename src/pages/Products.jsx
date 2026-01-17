import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Simulatsiya uchun mahsulotlar
    const sampleProducts = [
      {
        id: 1,
        name: "Mahsulot 1",
        price: 10000,
        image: "https://via.placeholder.com/150",
      },
      {
        id: 2,
        name: "Mahsulot 2",
        price: 20000,
        image: "https://via.placeholder.com/150",
      },
      {
        id: 3,
        name: "Mahsulot 3",
        price: 30000,
        image: "https://via.placeholder.com/150",
      },
    ];
    setProducts(sampleProducts);
  }, []);

  return (
    <div>
      <h1>Mahsulotlar</h1>
      <div className="products-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;
