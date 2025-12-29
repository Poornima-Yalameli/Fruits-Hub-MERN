import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./GetAddress.css";

function GetAddress() {
  const [addresses, setAddresses] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      navigate("/user/login");
      return;
    }
    const fetchAddresses = async () => {
      try {
        const res = await fetch("/api/getAddress", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setAddresses(data.addresses || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchAddresses();
  }, [navigate]);

  if (addresses === null) return <p>Loading addresses...</p>;

  if (addresses.length === 0) {
    navigate("/user/addAddress");
    return null;
  }

  const placeOrder = async () => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("You must login to place an order.");
      navigate("/user/login");
      return;
    }

    const items = JSON.parse(localStorage.getItem("buyItems"));
    const totalAmount = Number(localStorage.getItem("buyTotal"));

    if (!items || !totalAmount) {
      alert("No items or total amount found. Please try again.");
      return;
    }

    const orderBody = {
      items,
      totalAmount,
      address: addresses[0],
      paymentMethod,
    };

    try {
      const res = await fetch("/api/order/pay", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderBody),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        alert("Order placed successfully!");
        localStorage.removeItem("buyItems");
        localStorage.removeItem("buyTotal");
        // navigate("/user/orders"); // Navigate to orders page
        navigate(`/user/order-success/${data.order._id}`);
      } else {
        alert(`Failed to place the order: ${data.message || "Unknown error"}`);
      }
    } catch (err) {
      console.error("Place order error:", err);
      alert("Error placing the order. Please try again.");
    }
  };

  return (
    <div className="container-address">
      {addresses.map((addr) => (
        <div key={addr._id}>
          <p>
            <span className="user-add-name">Delivering to {addr.fullname}</span>
            <br></br>
            {addr.street}&nbsp;
            {addr.city},<br></br>
            {addr.pincode}{" "}
            <span className="user-add-state">
              <br></br>
              {addr.state}
            </span>
          </p>
        </div>
      ))}
      <div>
        <p>Select payment method</p>
        <label>
          <input
            type="radio"
            name="payment"
            value="COD"
            checked={paymentMethod === "COD"}
            onChange={() => setPaymentMethod("COD")}
          />
          cash on delivery
        </label>
        <br />
        <label>
          <input
            type="radio"
            name="payment"
            value="ONLINE_FAKE"
            checked={paymentMethod === "ONLINE_FAKE"}
            onChange={() => setPaymentMethod("ONLINE_FAKE")}
          />
          Online payment
        </label>
      </div>
      <button
        type="button"
        class="btn btn-warning btn-sm text-uppercase address-btn"
        onClick={placeOrder}
      >
        continue
      </button>
    </div>
  );
}
export default GetAddress;
