import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./ViewOrderDetails.css";

function ViewOrderDetails() {
  const { orderId } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      const token = localStorage.getItem("userToken");
      if (!token) return;

      try {
        const res = await fetch(`/api/order/${orderId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setOrder(data.order);
      } catch (err) {
        console.error(err);
        alert("Error fetching order");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) return <p>Loading order...</p>;
  if (!order) return <p>Order not found</p>;

  return (
    <>
      <div className="orderdetails-wrapper">
        <div className="orderdetails">
          <div>
            <span className="orderlabel">Order Id: </span>
            <span className="ordervalue"> {order._id}</span>
            <br></br>

            <span className="orderlabel">Payment Status:</span>
            <span className="ordervalue"> {order.paymentStatus}</span>
            <br></br>
            <span className="orderlabel">Order Status:</span>
            <span className="ordervalue"> {order.orderStatus}</span>
            <br></br>
            <span className="orderlabel">Ordered At:</span>
            <span className="ordervalue">
              {" "}
              {new Date(order.createdAt).toLocaleString()}
            </span>
          </div>

          <div className="mb-3">
            {order.items.map((item) => (
              <div key={item.fruitId}>
                <span className="item">{item.name}</span>
                <br></br>
                <span className="item">
                  {item.quantity}&nbsp;{item.unit}
                </span>
                <br></br>
              </div>
            ))}
          </div>

          <span className="orderlabel">Total Amount: </span>
          <span className="ordervalue"> &#8377; {order.totalAmount}</span>
          <br></br>
          <div>
            <div>
              {" "}
              <h6 className="userAdd">Delivery Address:</h6>
              <span className="orderaddress">{order.address.fullname}</span>
              <p className="orderaddress">
                {" "}
                {order.address.street}, {order.address.city},{" "}
                {order.address.state}, {order.address.pincode}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ViewOrderDetails;
