import { useParams, useNavigate } from "react-router-dom";

function OrderSuccess() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const cancelOrder = async () => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("No token found");
      return;
    }

    try {
      const res = await fetch(`/api/order/cancel/${orderId}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      console.log("RESPONSE:", data);

      if (res.ok && data.success) {
        alert("Order cancelled successfully!");
        navigate("/user/orders"); // go back to orders list
      } else {
        alert(data.message || "Failed to cancel order");
      }
    } catch {
      alert("Server error");
    }
  };

  return (
    <div className="container-fluid px-2 MyOrders">
      <div className="row g-2">
        <div className="col-lg-3 col-md-6 col-sm-6 col-12">
          <div className="orderbox">
            <div>
              <span className="orderID">OrderID:</span>
              <br></br>
              <span>{orderId}</span>
            </div>

            <button
              type="button"
              className="btn btn-warning btn-sm orderbtn"
              onClick={cancelOrder}
            >
              Cancel Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default OrderSuccess;
