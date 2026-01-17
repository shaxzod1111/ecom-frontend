import React from "react";

const OrderItem = ({ order }) => {
  return (
    <div>
      <h3>Buyurtma #{order.id}</h3>
      <p>Sana: {order.date}</p>
      <p>Jami: {order.total}</p>
    </div>
  );
};

export default OrderItem;
