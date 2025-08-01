import React from "react";

function Cart({ cart }) {
  return (
    <div className="container mt-4">
      <h2 className="mb-4">🛒 عربة الشراء</h2>
      {cart.length === 0 ? (
        <p>لا يوجد كتب مضافة بعد.</p>
      ) : (
        <ul className="list-group">
          {cart.map((book, index) => (
            <li className="list-group-item" key={index}>
              {book.title} - {book.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Cart;
