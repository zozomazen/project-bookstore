import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container text-center mt-5">
      <h1>مرحباً بك في مكتبة الكتب 📚</h1>
      <p>اختر ما تريد فعله:</p>
      <Link to="/buy" className="btn btn-success m-2">شراء كتب</Link>
      <Link to="/borrow" className="btn btn-info m-2">استعارة كتب</Link>
    </div>
  );
}

export default Home;
