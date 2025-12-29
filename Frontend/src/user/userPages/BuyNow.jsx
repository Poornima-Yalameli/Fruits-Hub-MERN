import { useNavigate } from "react-router-dom";

function BuyNow({ cart, fruit, quantity }) {
  const navigate = useNavigate();

  const handleBuyNow = () => {
    const token = localStorage.getItem("userToken");

    if (!token) {
      navigate("/user/login");
      return;
    }

    // CASE 1: Buy from CART
    if (cart && cart.items && cart.items.length > 0) {
      // Map cart items to match backend schema
      const buyItems = cart.items.map((item) => ({
        fruitId: item.fruitId, // must match backend schema
        name: item.name,
        price: item.price * (1 - (item.discount || 0) / 100), // apply discount if any
        quantity: item.quantity,
        unit: item.unit,
        image: item.image.url,
      }));

      // Total amount for all cart items
      const totalAmount = buyItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      localStorage.setItem("buyItems", JSON.stringify(buyItems));
      localStorage.setItem("buyTotal", String(totalAmount));

      navigate("/user/getAddress");
      return;
    }

    // CASE 2: Buy from FRUIT DETAILS (single fruit)
    if (fruit && quantity) {
      const singleItem = [
        {
          fruitId: fruit._id,
          name: fruit.name,
          price: fruit.price * (1 - fruit.discount / 100),
          quantity: quantity,
          unit: fruit.unit,
          image: fruit.image.url,
        },
      ];
      const totalAmount = singleItem[0].price * quantity;

      localStorage.setItem("buyItems", JSON.stringify(singleItem));
      localStorage.setItem("buyTotal", String(totalAmount));

      navigate("/user/getAddress");
    }
  };

  return (
    <button className="btn btn-sm btn-size-buy" onClick={handleBuyNow}>
      Buy Now
    </button>
  );
}

export default BuyNow;
