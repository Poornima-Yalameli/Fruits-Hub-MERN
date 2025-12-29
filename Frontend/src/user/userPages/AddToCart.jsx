import React from "react";
import { useNavigate } from "react-router-dom";

function AddToCart({ fruit, quantity, unit }) {
  const navigate = useNavigate();

  function isLoggedIn() {
    return localStorage.getItem("userToken") ? true : false;
  }

  const handleAddToCart = async () => {
    const token = localStorage.getItem("userToken");

    if (!isLoggedIn()) {
      alert("you must login to add items to the cart");
      navigate("/user/login");
      return;
    }
    const cartIem = {
      fruitId: fruit._id,
      quantity: quantity,
    };

    try {
      const res = await fetch("/api/cart/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(cartIem),
      });
      const data = await res.json();
      if (res.ok) {
        alert(`Added ${quantity} ${unit} ${fruit.name} to the cart`);
        navigate("/user/cart");
      } else {
        alert(`Error:${data.message}`);
      }
    } catch (error) {
      console.error("Error adding item to cart:", error);
      alert("Something went wrong while adding to cart");
    }
  };
  return (
    <button
      className="btn btn-sm btn-warning btn-size me-3"
      type="submit"
      onClick={handleAddToCart}
    >
      Add to cart
    </button>
  );
}
export default AddToCart;
