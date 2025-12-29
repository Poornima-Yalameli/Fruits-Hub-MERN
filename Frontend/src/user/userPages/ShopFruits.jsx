import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "./ShopFruits.css";

function ShopFruits() {
  const [allFruits, setAllFruits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
          <h4 className="fruits-head">
            Fresh Fruits, Available Now - Shop and Buy!
          </h4>
          {allFruits.map((fruit) => (
            <div
              className="col-lg-2 col-md-4 col-sm-6 col-12 mb-md-2 mb-sm-2 d-flex justify-content-center"
              key={fruit._id}
            >
              <div className="card m-1">
                <img
                  src={fruit.image.url}
                  className="card-img-top"
                  alt="listing image"
                />

                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="card-text mb-0">{fruit.name}</div>

                    <Link to={`/user/fruits/${fruit._id}`}>
                      <button type="button" className="badge  btnsize">
                        View Details
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default ShopFruits;
