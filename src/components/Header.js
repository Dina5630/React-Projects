import React,{useState} from "react";
import EClogo from "../assets/EClogo.png";
import "./Header.css";

const Header = () => {
    const[searchText, setSearchText]=useState("");

    const handleSearchChange = (event) => {
        setSearchText(event.target.value);
        console.log(event.target.value);

    }
  return (
    <div className="header">
      <div className="logo">
        <img src={EClogo} alt="EasyCart Logo" />
      </div>

      <div className="search-bar">
        <input type="text" placeholder="Search for products..." onChange={handleSearchChange} value ={searchText}/>
        <button className="search-btn">🔍</button>
      </div>

        <div className="header-buttons">
        <button className="order-btn">Orders</button>
        <button className="cart-btn">🛒 Cart</button>
      </div>
    </div>
  );
};

export default Header;
