import { Modal } from "react-responsive-modal";
import "react-responsive-modal/styles.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { formValidation } from "../../javascript/scriptValidation";
import { validateDiscount } from "../../javascript/addDiscount";

import "./AddFruit.css";
import "../../popupStyles/Popup.css";

function AddFruit() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin/adminLogin"); // redirect if not logged in
    } else {
      formValidation();
    }
  }, [navigate]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");
  const [unit, setUnit] = useState("kg");
  const [weightPerUnit, setWeightPerUnit] = useState("");
  const [discount, setDiscount] = useState("");
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState("in stock");
  const [tags, setTags] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("fruit[name]", name);
    formData.append("fruit[description]", description);
    formData.append("fruit[price]", price);
    formData.append("fruit[stockQuantity]", stockQuantity);
    formData.append("fruit[unit]", unit);
    formData.append("fruit[weightPerUnit]", weightPerUnit);
    formData.append("fruit[discount]", discount);
    formData.append("fruit[status]", status);
    formData.append(
      "fruit[tags]",
      tags.split(",").map((tag) => tag.trim())
    );
    formData.append("image", image);

    try {
      const token = localStorage.getItem("adminToken");

      const res = await fetch("/api/addFruit", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();
      console.log(data.message);

      setName("");
      setDescription("");
      setPrice("");
      setStockQuantity("");
      setWeightPerunit("");
      setDiscount("");
      setStatus("");
      setTags("");
      setImage(null);

      setOpen(false);
      navigate("/admin");
      alert("Stock Added Successfully!");
      navigate("/admin/notification");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <Modal
      open={open}
      onClose={() => {
        setOpen(false);
        navigate("/admin");
      }}
      center
      closeOnOverlayClick={false}
      styles={{
        modal: {
          width: "70vw",
          overflow: "auto",
          padding: "3rem",
          backgroundColor: "#f2f2f2",
        },
        closeButton: {
          fill: "#8b0000",
        },
      }}
    >
      <div className="container">
        <div className="row">
          <div>
            <form
              onSubmit={handleSubmit}
              className="needs-validation"
              noValidate
              encType="multipart/form-data"
            >
              <h6 className="text-center header">
                <i className="fa-solid fa-apple-whole"></i>Add-Fruit
                <i className="fa-solid fa-apple-whole"></i>
              </h6>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Name
                </label>
                <input
                  className="form-control input-border-change"
                  placeholder="A delicious fruit"
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="description" className="form-label">
                  Description
                </label>
                <textarea
                  className="form-control input-border-change"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                ></textarea>
              </div>

              <div className="mb-3">
                <label htmlFor="image" className="form-label">
                  Upload Fruit Image
                </label>
                <input
                  type="file"
                  name="image"
                  className="form-control input-border-change"
                  onChange={(e) => setImage(e.target.files[0])}
                  required
                />
              </div>

              <div className="row">
                <div className="mb-3 col-md-6">
                  <label htmlFor="price" className="form-label">
                    Price
                  </label>

                  <div className="input-group">
                    <input
                      type="number"
                      className="form-control input-border-change"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                    />
                    <select
                      className="form-select input-border-change"
                      style={{ maxWidth: "70px" }}
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                    >
                      <option value="kg">kg</option>
                      <option value="piece">piece</option>
                      <option value="dozen">dozen</option>
                    </select>
                  </div>
                </div>

                <div className="mb-3 col-md-6">
                  <label htmlFor="weightPerUnit" className="form-label">
                    Weight per units(in grams)
                  </label>
                  <input
                    type="number"
                    className="form-control input-border-change"
                    value={weightPerUnit}
                    onChange={(e) => setWeightPerUnit(e.target.value)}
                  />
                </div>

                <div className="mb-3 col-md-6">
                  <label htmlFor="stock" className="form-label">
                    Stock
                  </label>
                  <div className="input-group">
                    <input
                      className="form-control input-border-change"
                      value={stockQuantity}
                      onChange={(e) => setStockQuantity(e.target.value)}
                      required
                    />
                    <select
                      className="form-select input-border-change"
                      style={{ maxWidth: "70px" }}
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                    >
                      <option value="kg">kg</option>
                      <option value="piece">piece</option>
                      <option value="dozen">dozen</option>
                    </select>
                  </div>
                </div>

                <div className="mb-3 col-md-6">
                  <label htmlFor="discount" className="form-label">
                    Discount
                  </label>
                  <input
                    type="number"
                    className="form-control input-border-change"
                    value={discount}
                    onChange={(e) =>
                      setDiscount(validateDiscount(e.target.value))
                    }
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="status" className="form-label">
                    Status
                  </label>
                  <select
                    className="form-select input-border-change"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="in stock">In Stock</option>
                    <option value="out of stock">Out of stock</option>
                    <option value="unavailable">Unavailable</option>
                    <option value="discontinued">Discontinued</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="tags" className="form-label">
                    Tags
                  </label>
                  <input
                    type="text"
                    className="form-control input-border-change"
                    placeholder="tropical,seasonal,organic"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                  />
                </div>
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="btn btn-sm text-uppercase addfruit-btn"
                >
                  Add-Fruit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Modal>
  );
}
export default AddFruit;
