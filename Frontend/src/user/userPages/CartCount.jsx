import { useEffect, useState } from "react";
// import "./CartCount.css";

function CartCount() {
  const [fruitCount, setFruitCount] = useState(0);

  useEffect(() => {
    const fetchCartCount = async () => {
      const token = localStorage.getItem("userToken");
      if (!token) {
        setFruitCount(0);
        return;
      }
      try {
        const res = await fetch("/api/cart", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          const uniqueFruits = new Set(data.items.map((fruit) => fruit.name));

          setFruitCount(uniqueFruits.size);
        } else {
          console.error("Failed to fetch cart");
          setFruitCount(0); // If there's an error, assume the cart is empty
        }
      } catch (error) {
        console.error("Error fetching cart count:", error);
        setFruitCount(0); // In case of any error, assume cart is empty
      }
    };

    fetchCartCount();
  }, []);
  return (
    <span className="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-danger">
      {fruitCount} <span className="visually-hidden">fruits in cart</span>
    </span>
  );
}
export default CartCount;
