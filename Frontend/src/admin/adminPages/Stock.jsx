import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Stock.css";

function Stock() {
  const [allFruits, setAllFruits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin/adminLogin"); // redirect if not logged in
      return;
    }
    const fetchAllFruits = async () => {
      try {
        const res = await fetch("/api/allFruits");
        const data = await res.json();
        setAllFruits(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching listings:", err);
      }
    };
    fetchAllFruits();
    setLoading(false);
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="container px-lg-2">
        <div className="row gx-3 gy-3 mb-3">
          {allFruits.map((fruit) => (
            <div
              key={fruit._id}
              className="col-lg-3 col-md-6 col-sm-12 col-12 mb-md-2 mb-sm-2 d-flex"
            >
              <div className="stock-box">
                <p className="stock-label">
                  <span className="stock-name">{fruit.name}</span>
                </p>
                <img
                  src={fruit.image.url}
                  alt="fruit image"
                  style={{ height: "15rem", width: "15rem" }}
                  className="fruit-img-card"
                />
                <div className="stock-des">
                  <p className="stock-value"> {fruit.description}</p>
                </div>
                <p className="stock-label">
                  {" "}
                  <span className="stock-labelAll">Discount:</span>{" "}
                  {fruit.discount}% off
                </p>
                <p className="stock-label">
                  {" "}
                  <span className="stock-labelAll">Stock:</span>{" "}
                  {fruit.stockQuantity}
                </p>
                <p className="stock-label">
                  {" "}
                  <span className="stock-labelAll"> Price: &#8377;</span>{" "}
                  {fruit.price.toLocaleString("en-IN")} / {fruit.unit}
                </p>
                <p className="stock-label">
                  <span className="stock-labelAll">WeightperUnit: </span>{" "}
                  {fruit.weightPerUnit}
                </p>
                <p className="stock-label">
                  {" "}
                  <span className="stock-labelAll">Tags:</span> {fruit.tags}
                </p>
                <p className="stock-label">
                  <span className="stock-labelAll">Total:</span> &#8377;{" "}
                  {(
                    fruit.price *
                    (1 - fruit.discount / 100) *
                    quantity
                  ).toLocaleString("en-IN")}{" "}
                  / kg
                </p>
                <div>
                  <button
                    type="button"
                    className="btn btn-warning btn-sm me-2 stock-btn"
                    onClick={() => navigate(`/admin/stock/${fruit._id}/edit`)} // navigate to edit page
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="btn btn-danger btn-sm stock-btn"
                    onClick={() => navigate(`/admin/stock/delete/${fruit._id}`)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default Stock;
