import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MyCart.css";
import CartFruitQtyEdit from "./CartFruitQtyEdit";
import BuyNow from "./BuyNow";
import { cartTotal } from "../../javascript/cartTotal";

function MyCart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCart = async () => {
      const token = localStorage.getItem("userToken");

      if (!token) {
        alert("you must login to view cart");
        navigate("/user/login");
        return;
      }

      try {
        const res = await fetch("/api/cart", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) {
          throw new Error("Failed to fetch cart");
        }
        const data = await res.json();

        setCart(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching cart:", error);
        setLoading(false);
      }
    };
    fetchCart();
  }, [navigate]);

  const handleDelete = async (itemId) => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("You must login to delete item in your cart");
      navigate("/user/login");
      return;
    }
    try {
      const res = await fetch(`/api/cart/item/${itemId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Failed to delete item");

      const data = await res.json();
      setCart(data.cart);
    } catch (error) {
      console.error(error);
      alert("Error deleting item");
    }
  };

  if (loading) {
    return <div>Loading your cart...</div>;
  }

  if (!cart || cart.items.length === 0) {
    return <div>Your cart is empty.</div>;
  }

  const total = cartTotal(cart.items);
  return (
    <>
      <div className="cart-container p-4 p-md-2 py-sm-2">
        <div className="row cart-row">
          {cart.items.map((fruit) => (
            <div className="cart" key={fruit._id}>
              <div className="cart-img">
                <p className="cartfruitname">{fruit.name}</p>
                <img
                  src={fruit.image}
                  className="cart-item-image"
                  alt={fruit.name}
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "cover",
                    border: "1px solid #000000",
                  }}
                />
              </div>

              <div className="cart-content">
                <p className="cart-text">
                  <CartFruitQtyEdit
                    fruit={fruit}
                    cart={cart}
                    setCart={setCart}
                  />
                  <br></br>
                  Total: &#8377;
                  {(fruit.price * fruit.quantity).toLocaleString("en-IN")}
                  <br></br>
                  <i
                    class="fa-solid fa-trash"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleDelete(fruit._id)}
                  ></i>
                </p>
              </div>
            </div>
          ))}
          <div className="buyfromcart">
            <span className="carttotal">
              Total: &#8377;{total.toLocaleString("en-IN")}
            </span>
            <BuyNow cart={cart} total={total} />
          </div>
        </div>
      </div>
    </>
  );
}
export default MyCart;
