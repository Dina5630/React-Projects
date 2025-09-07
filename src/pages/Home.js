import React from "react";
import Header from "../components/Header";   
import Products from "../components/Products";  

const Home = () => {
  const products = [
    { id: 1, name: "iPhone 15", category: "Mobiles", price: 79999, image: "https://m.media-amazon.com/images/I/81SigpJN1KL._SX679_.jpg" },
    { id: 2, name: "Samsung Galaxy S24", category: "Mobiles", price: 69999, image: "https://m.media-amazon.com/images/I/717Q2swzhBL._AC_UY327_FMwebp_QL65_.jpg" },
    { id: 3, name: "OnePlus 12", category: "Mobiles", price: 55999, image: "https://m.media-amazon.com/images/I/61cNdwti0QL._AC_UY327_FMwebp_QL65_.jpg" },
    { id: 4, name: "MacBook Pro", category: "Laptops", price: 149999, image: "https://m.media-amazon.com/images/I/61S+iQmF5NL._AC_UY327_FMwebp_QL65_.jpg" },
    { id: 5, name: "Dell XPS 15", category: "Laptops", price: 119999, image: "https://m.media-amazon.com/images/I/712BTytH+7L._AC_UY327_FMwebp_QL65_.jpg" },

    { id: 6, name: "Men's T-Shirt", category: "Mens Collection", price: 999, image: "https://m.media-amazon.com/images/I/71eOm7zISUL._AC_UF480,600_SR480,600_.jpg" },
    { id: 7, name: "Men's Jeans", category: "Mens Collection", price: 1999, image: "https://m.media-amazon.com/images/I/81BxliokD0L._AC_UL480_FMwebp_QL65_.jpg" },
    { id: 8, name: "Women's Dress", category: "Womens Collection", price: 2499, image: "https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/80903c49-528a-404f-803f-4a5e0e2833dc._CR0,0,1200,628_SX810_CB1169409_QL70_.jpg" },
    { id: 9, name: "Women's Saree", category: "Womens Collection", price: 3999, image: "https://m.media-amazon.com/images/I/71SYCBsloBL._AC_UL480_FMwebp_QL65_.jpg" },
    { id: 10, name: "Men's Jacket", category: "Mens Collection", price: 2999, image: "https://m.media-amazon.com/images/I/61zXxLhtF5L._AC_UL480_FMwebp_QL65_.jpg" },

    { id: 11, name: "Rolex Watch", category: "Watches", price: 250000, image: "https://m.media-amazon.com/images/I/81qHL1VCb+L._AC_UL480_FMwebp_QL65_.jpg" },
    { id: 12, name: "Casio G-Shock", category: "Watches", price: 5999, image: "https://m.media-amazon.com/images/I/71mVQp3R08L._AC_UL480_FMwebp_QL65_.jpg" },
    { id: 13, name: "Adidas Football", category: "Sports Kits", price: 1999, image: "https://m.media-amazon.com/images/I/710CEtFrGNL._AC_UL480_FMwebp_QL65_.jpg" },
    { id: 14, name: "Nike Running Shoes", category: "Sports Kits", price: 6999, image: "https://m.media-amazon.com/images/I/81+bDAJ8VPL._SX695_.jpg" },
    { id: 15, name: "Badminton", category: "Sports Kits", price: 3999, image: "https://m.media-amazon.com/images/I/811uMleY5-L._AC_UL480_FMwebp_QL65_.jpg" },

    { id: 16, name: "Samsung Washing Machine", category: "Appliances", price: 25999, image: "https://m.media-amazon.com/images/I/71K-2giugJL._AC_UY327_FMwebp_QL65_.jpg" },
    { id: 17, name: "LG Air Conditioner", category: "Appliances", price: 45999, image: "https://m.media-amazon.com/images/I/61JZ82cn8WL._AC_UY327_FMwebp_QL65_.jpg" },
    { id: 18, name: "IFB Microwave", category: "Appliances", price: 15999, image: "https://m.media-amazon.com/images/I/61n-dJ0vUAL._AC_UY327_FMwebp_QL65_.jpg" },
    { id: 19, name: "Urban Native Water Purifier", category: "Appliances", price: 22999, image: "https://m.media-amazon.com/images/I/517EfJgvjrL._AC_UY327_FMwebp_QL65_.jpg" },
    { id: 20, name: "Sony Dolby Digital Sound Bar", category: "Appliances", price: 39999, image: "https://m.media-amazon.com/images/I/71h7fLNEQPL._AC_UY327_FMwebp_QL65_.jpg" }
  ];

  return (
    <div>
      <Header />
      <Products products={products} />
    </div>
  );
};

export default Home;
