import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminAllOrder.css";

function AdminAllOrder() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("/api/adminAllOrders");
        const data = await res.json();
        setOrders(data.orders || []);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };
    fetchOrders();
  }, []);

  if (orders.length === 0) return <p>No orders yet</p>;

  return (
    <div>
      <div className="container-fluid px-2 MyOrders">
        <div className="row g-2">
          <h6>All orders</h6>
          {orders.map((order) => (
            <div key={order._id} className="col-lg-3 col-md-6 col-sm-6 col-12">
              <div className="orderbox">
                <div>
                  <span className="orderID">OrderID:</span>
                  <br></br>
                  <span>{order._id}</span>
                </div>
                <div>
                  <span className="orderName">Username:</span>
                  <br></br>
                  <span>{order.userId?.username}</span>
                </div>
                <div>
                  <span className="ordermail">User mail:</span>
                  <br></br>
                  <span>{order.userId?.email}</span>
                </div>
                <div>
                  <span className="orderStatus">Status:</span>
                  <br></br>
                  <span>{order.orderStatus}</span>
                </div>

                <button
                  type="button"
                  className="btn btn-warning btn-sm orderbtn"
                  onClick={() => navigate(`/admin/order/${order._id}`)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default AdminAllOrder;
