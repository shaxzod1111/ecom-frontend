import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-blue-600 text-white p-4">
      <nav className="container mx-auto flex space-x-4">
        <Link to="/" className="hover:underline">
          Bosh sahifa
        </Link>
        <Link to="/products" className="hover:underline">
          Mahsulotlar
        </Link>
        <Link to="/cart" className="hover:underline">
          Savatcha
        </Link>
        <Link to="/login" className="hover:underline">
          Kirish
        </Link>
      </nav>
    </header>
  );
};

export default Header;
