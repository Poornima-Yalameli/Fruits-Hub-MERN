import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./AdminOrderDetails.css";

function AdminOrderDetails() {
  const [order, setOrder] = useState(null);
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

  if (!order) return <p>Loading........</p>;

  return (
    <>
      <div className="adminorderdetails-wrapper">
        <div className="adminorderdetail">
          <div className="mb-3">
            <h5>User Order Details</h5>
            <span className="adminorderlabel">Order Id: </span>
            <span className="adminordervalue"> {order._id}</span>
            <br></br>
            <span className="adminorderlabel">Username: </span>
            <span className="adminordervalue">
              {order.userId?.username}
            </span>{" "}
            <br></br>
            <span className="adminorderlabel">User mail: </span>
            <span className="adminordervalue">{order.userId?.email}</span>
            <br></br>
            <span className="adminorderlabel">Status: </span>
            <span className="adminordervalue">{order.orderStatus}</span>
          </div>

          <div>
            {order.items.map((item, idx) => (
              <div key={idx}>
                <span className="adminorderlabel">FruitId: </span>
                <span className="adminordervalue">{item.fruitId}</span>
                <br></br>

                <span className="adminorderlabel">Fruit name: </span>
                <span className="adminordervalue">{item.name}</span>
                <br></br>

                <span className="adminorderlabel">Quantity: </span>
                <span className="adminordervalue">
                  {item.quantity}&nbsp;
                  {item.unit}
                </span>
                <br></br>
              </div>
            ))}
          </div>

          <div className="mt-3">
            <span className="adminorderlabel">Amount: </span>
            <span className="adminordervalue">&#8377;{order.totalAmount}</span>
          </div>
          <button
            type="button"
            className="btn btn-warning btn-sm adminorderbtn"
            onClick={() => navigate(`/admin/order/update/${order._id}`)}
          >
            Update status
          </button>
        </div>
      </div>
    </>
  );
}
export default AdminOrderDetails;
