import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./AdminUpdateOrderStatus.css";

function AdminUpdateOrderStatus() {
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders/admin/${id}`);
        const data = await res.json();
        setOrder(data.order || null);
      } catch (err) {
        console.error("Error fetching order:", err);
      }
    };
    fetchOrder();
  }, [id]);

  useEffect(() => {
    if (order) {
      setStatus(order.orderStatus);
    }
  }, [order]);

  const updateStatus = async () => {
    try {
      const res = await fetch(`/api/orders/admin/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderStatus: status }),
      });
      const data = await res.json();
      if (data.success) {
        alert("order status updated");
        navigate("/admin/adminAllOrders");
      } else {
        alert("failed to update status");
      }
    } catch (err) {
      console.error("error updating status:", err);
    }
  };
  if (!order) return <p>Loading.....</p>;
  return (
    <>
      <div className="updatewrapper">
        <div className="updateorder">
          <div>
            <h6>Update order status</h6>
            <span className="updatelabel">Order Id: </span>
            <span className="updatevalue"> {order._id}</span>
            <br />
            <span className="updatelabel">Current Status: </span>
            <span className="updatevalue"> {order.orderStatus}</span>
            <br />
          </div>

          <div>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option disabled value="">
                Select Status
              </option>
              <option value="Processing">Processing</option>
              <option value="Packed">Packed</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div>
            <button
              type="button"
              className="btn btn-warning btn-sm adminupdatebtn"
              onClick={updateStatus}
            >
              Update Status
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default AdminUpdateOrderStatus;
