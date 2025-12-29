import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Modal } from "react-responsive-modal";
import "react-responsive-modal/styles.css";

function AddAddress() {
  const [open, setOpen] = useState(true);

  const [fullname, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [country, setCountry] = useState("India");
  const [district, setDistrict] = useState("");
  const [landmark, setLandmark] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      fullname,
      phone,
      street,
      city,
      state,
      pincode,
      country,
      district,
      landmark,
    };

    const token = localStorage.getItem("userToken");
    const res = await fetch("/api/addAddress", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    console.log(data);

    setFullName("");
    setPhone("");
    setStreet("");
    setCity("");
    setState("");
    setPincode("");
    setDistrict("");
    setLandmark("");

    setOpen(false);
    navigate("/user/getAddress", { replace: true });
    // navigate("/user/allFruits");
  };

  return (
    <Modal
      open={open}
      onClose={() => {
        setOpen(false);
        // navigate("/user/cart");
        navigate("/user/getAddress", { replace: true });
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
          <form
            onSubmit={handleSubmit}
            className="needs-validation"
            noValidate
            encType="multipart/form-data"
          >
            <h6 className="text-center header">
              <i className="fa-solid fa-apple-whole"></i>Add-Address
              <i className="fa-solid fa-apple-whole"></i>
            </h6>

            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                FullName
              </label>
              <input
                className="form-control input-border-change"
                placeholder="Your full name"
                required
                type="text"
                value={fullname}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="description" className="form-label">
                Street
              </label>
              <textarea
                className="form-control input-border-change"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                required
              ></textarea>
            </div>

            <div className="row">
              <div className="mb-3 col-md-6">
                <label htmlFor="name" className="form-label">
                  Phone
                </label>
                <input
                  className="form-control input-border-change"
                  required
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="mb-3 col-md-6">
                <label htmlFor="name" className="form-label">
                  PinCode
                </label>
                <input
                  className="form-control input-border-change"
                  required
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                />
              </div>
            </div>
            <div className="row">
              <div className="mb-3 col-md-6">
                <label htmlFor="name" className="form-label">
                  City
                </label>
                <input
                  className="form-control input-border-change"
                  required
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <div className="mb-3 col-md-6">
                <label htmlFor="name" className="form-label">
                  State
                </label>
                <input
                  className="form-control input-border-change"
                  required
                  type="text"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Country</label>
              <input
                className="form-control input-border-change"
                required
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              />
            </div>

            <div className="row">
              <div className="mb-3 col-md-6">
                <label className="form-label">District</label>
                <input
                  className="form-control input-border-change"
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                />
              </div>

              <div className="mb-3 col-md-6">
                <label className="form-label">Landmark</label>
                <input
                  className="form-control input-border-change"
                  type="text"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                />
              </div>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="btn btn-sm text-uppercase addfruit-btn"
              >
                Add-Address
              </button>
            </div>
          </form>
        </div>
      </div>
    </Modal>
  );
}

export default AddAddress;
