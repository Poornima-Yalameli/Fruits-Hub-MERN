import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./OrderList.css";

function OrderList() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("userToken");
      if (!token) return;

      try {
        const res = await fetch("/api/order/my-orders", {
          headers: { Authorization: `Bearer ${token}` },
        });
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
    <div className="container-fluid px-2 MyOrders">
      <div className="row g-2">
        {orders.map((order) => (
          <div key={order._id} className="col-lg-3 col-md-6 col-sm-6 col-12">
            <div className="orderbox">
              <div>
                <span className="orderID">OrderID:</span>
                <br></br>
                <span>{order._id}</span>
              </div>

              <div>
                {order.items.map((item) => (
                  <div key={item.fruitId}>
                    <span className="orderName">OrderName:</span>
                    <br></br>
                    <span>{item.name}</span>
                    <br></br>
                  </div>
                ))}
              </div>

              <div>
                <span className="orderAmount">Total Amount:</span>
                <br></br>
                <span>&#8377; {order.totalAmount}</span>
              </div>

              <div>
                <span className="orderPay">Payment Status:</span>
                <br></br>
                <span>{order.paymentStatus}</span>
              </div>

              <button
                type="button"
                className="btn btn-warning btn-sm orderbtn"
                onClick={() => navigate(`/user/order/${order._id}`)}
              >
                View details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default OrderList;
