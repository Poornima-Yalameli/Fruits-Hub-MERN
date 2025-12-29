import { Modal } from "react-responsive-modal";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "react-responsive-modal/styles.css";
import "../../popupStyles/Popup.css";
import { formValidation } from "../../javascript/scriptValidation";
import "./UserLogin.css";

function UserLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [open, setOpen] = useState(true);

  useEffect(() => {
    formValidation();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (data.token) {
        localStorage.setItem("userToken", data.token);
        alert("You are logged in!");
      } else {
        alert("login failed! please check ur credentials");
      }
      console.log(data.message);

      setEmail("");
      setPassword("");
      setOpen(false);
      navigate("/user/allFruits");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Modal
      open={open}
      onClose={() => {
        setOpen(false);
        navigate("/user/allFruits");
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
        <h6 className="text-center header">
          FruitsHub
          <i className="fa-solid fa-apple-whole"></i>
        </h6>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            name="email"
            type="email"
            className="form-control  single-line-input"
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
        <Link to="/user/forgotPassword" className="forgotpass">
          Forgot Password?
        </Link>
        <div className="text-center">
          <button type="submit" className="btn btn-sm text-uppercase auth-btn">
            Login
          </button>
        </div>
      </form>
    </Modal>
  );
}
export default UserLogin;
