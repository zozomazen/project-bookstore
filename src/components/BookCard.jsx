import React from "react";
import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">{book.title}</h5>
          <p className="card-text">
            {book.type === "buy"
              ? `السعر: ${book.price}`
              : `المدة: ${book.duration}`}
          </p>
          <Link to={`/book/${book.id}`} className="btn btn-outline-primary">
            التفاصيل
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
