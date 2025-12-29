import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function SearchFruits() {
  const { searchTerm } = useParams(); // Extract search term from URL
  const [allFruits, setAllFruits] = useState([]);
  const [filteredFruits, setFilteredFruits] = useState([]);

  // Fetch fruits when component loads
  useEffect(() => {
    const fetchAllFruits = async () => {
      try {
        const res = await fetch("/api/allFruits");
        const data = await res.json();
        setAllFruits(data);
      } catch (err) {
        console.error("Error fetching listings:", err);
      }
    };
    fetchAllFruits();
  }, []);

  // Filter fruits based on searchTerm
  useEffect(() => {
    if (searchTerm) {
      const filtered = allFruits.filter((fruit) =>
        fruit.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredFruits(filtered); // Set filtered fruits
    } else {
      setFilteredFruits(allFruits); // Show all if no search term
    }
  }, [searchTerm, allFruits]);

  return (
    <div className="container px-lg-2">
      <div className="row gx-3 gy-3 mb-3">
        <h4 className="fruits-head">Search Results for: "{searchTerm}"</h4>
        {filteredFruits.length === 0 ? (
          <p>No fruits found matching "{searchTerm}"</p>
        ) : (
          filteredFruits.map((fruit) => (
            <div
              className="col-lg-2 col-md-4 col-sm-6 col-12 mb-md-2 mb-sm-2"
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
                      <button type="button" className="badge btnsize">
                        View Details
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default SearchFruits;
