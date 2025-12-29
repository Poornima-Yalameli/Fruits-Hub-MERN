import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { validateDiscount } from "../../javascript/addDiscount";

function ControlStock() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [fruit, setFruit] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");
  const [unit, setUnit] = useState("kg");
  const [weightPerUnit, setWeightPerunit] = useState("");
  const [discount, setDiscount] = useState("");
  const [status, setStatus] = useState("in stock");
  const [tags, setTags] = useState("");
  const [newImage, setNewImage] = useState(null);

  useEffect(() => {
    const fetchFruit = async () => {
      try {
        const token = localStorage.getItem("adminToken");
        const res = await fetch(`/api/stock/${id}/edit`, {
          headers: {
            Authorization: `Bearer ${token}`, // send token
          },
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data);
          return;
        }
        setFruit(data);
        setName(data.name);
        setDescription(data.description);
        setPrice(data.price);
        setStockQuantity(data.stockQuantity);
        setUnit(data.unit);
        setWeightPerunit(data.weightPerUnit);
        setDiscount(data.discount);
        setStatus(data.status);
        setTags(data.tags);
      } catch (error) {
        console.log(error);
      }
    };
    fetchFruit();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("adminToken");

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
    if (newImage) {
      formData.append("image", newImage);
    }

    const res = await fetch(`/api/stock/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!res.ok) {
      return;
    }

    const updateFruit = await res.json();
    setFruit(updateFruit);

    navigate("/admin/allFruits");
  };

  if (!fruit) {
    return <div>Loading........</div>;
  }
  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="needs-validation"
        noValidate
        encType="multipart/form-data"
      >
        <h6 className="text-center header">
          <i className="fa-solid fa-apple-whole"></i>Edit-Fruit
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
          <label htmlFor="image" className="form-label">
            Current Image
          </label>
          <br></br>
          {fruit.image?.url && (
            <img
              src={fruit.image.url}
              alt="Current"
              style={{
                width: "100px",
                height: "100px",
                marginBottom: "10px",
              }}
            />
          )}
          <input
            type="file"
            accept="image/*"
            className="form-control"
            onChange={(e) => setNewImage(e.target.files[0])}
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
              onChange={(e) => setWeightPerunit(e.target.value)}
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
              onChange={(e) => setDiscount(validateDiscount(e.target.value))}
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
        <button type="submit" className="btn btn-success text-uppercase">
          Update
        </button>
      </form>
    </div>
  );
}
export default ControlStock;
