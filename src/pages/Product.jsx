import React from "react";
import { useParams } from "react-router-dom";

const Product = () => {
  const { id } = useParams();
  return (
    <div>
      <h1>Mahsulot tafsilotlari</h1>
      <p>Mahsulot ID: {id}</p>
    </div>
  );
};

export default Product;
