import { useEffect, useState } from "react";

function CartFruitQtyEdit({ fruit, cart, setCart }) {
  const [quantity, setQuantity] = useState(fruit.quantity);

  useEffect(() => {
    setQuantity(fruit.quantity);
  }, [fruit.quantity]);

  const handleQtyChange = async (newQty) => {
    if (newQty < 1) return;

    fruit.quantity = newQty;
    setCart({ ...cart });

    const token = localStorage.getItem("userToken");

    const res = await fetch(`/api/cart/update/${fruit._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ quantity: newQty }),
    });

    if (!res.ok) {
      console.error("Failed to update cart Qty");
      return;
    }

    const updatedItem = await res.json();
    setQuantity(updatedItem.quantity);
  };
  return (
    <div>
      Quantity:
      <i
        className="fa-solid fa-minus"
        onClick={() => handleQtyChange(quantity - 1)}
      ></i>{" "}
      {quantity}
      {fruit.unit}
      <i
        className="fa-solid fa-plus"
        onClick={() => handleQtyChange(quantity + 1)}
      ></i>
    </div>
  );
}
export default CartFruitQtyEdit;
