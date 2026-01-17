import React from "react";

const CartItem = ({ item }) => {
  return (
    <div>
      <h3>{item.name}</h3>
      <p>Narx: {item.price}</p>
      <p>Miqdor: {item.quantity}</p>
    </div>
  );
};

export default CartItem;
