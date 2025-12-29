import { Modal } from "react-responsive-modal";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "react-responsive-modal/styles.css";
import "../../popupStyles/Popup.css";
import { formValidation } from "../../javascript/scriptValidation";

function AdminRegister() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [adminKey, setAdminKey] = useState("");

  useEffect(() => {
    formValidation();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/adminRegister", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, username, adminKey }),
      });
      const data = await res.json();
      alert(data.message);
      if (res.ok) {
        setOpen(false);
        navigate("/admin/adminLogin");
      } else {
        setOpen(false);
        navigate("/admin/adminLogin");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };
  return (
    <Modal
      open={open}
      onClose={() => {
        setOpen(false);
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
      <form className="needs-validation" onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="username" className="form-label">
            Usernmae
          </label>

          <input
            name="username"
            type="text"
            value={username}
            className="form-control single-line-input"
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            name="email"
            type="email"
            className="form-control single-line-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            name="password"
            type="password"
            className="form-control single-line-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="Adminkey" className="form-label">
            Admin Key
          </label>
          <input
            name="text"
            type="text"
            className="form-control single-line-input"
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            required
          />
        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-sm text-uppercase auth-btn">
            Register
          </button>
        </div>
      </form>
    </Modal>
  );
}
export default AdminRegister;
